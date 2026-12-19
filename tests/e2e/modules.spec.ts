import { expect, test } from '@playwright/test';

import { Fixtures, PASSWORD, supabaseEnv } from './helpers/fixtures';
import { seedPublishedStatement } from './helpers/seed-statements';

// What the firm sold is what the client sees (§5, §8). Until 0018 the portal
// read only sales_tax_enabled, so the Expenses and Income Taxes switches in
// /admin were recorded and then ignored — the nav showed every page whatever
// the firm had configured. These drive it through the browser, because a route
// that still answers is a way around the sale even when the link is gone.
// 0019 collapsed `statements` + `expenses` into one `bookkeeping` key.
test.describe('the portal shows the modules the firm sold', () => {
  test.skip(!supabaseEnv(), 'Supabase env not available');

  const fx = new Fixtures();
  test.afterAll(() => fx.cleanup());

  async function clientOn(
    label: string,
    modules: { bookkeeping: boolean; income_taxes: boolean; balance_sheet?: boolean },
    salesTax: boolean,
  ) {
    const user = await fx.makeUser(label);
    const entityId = await fx.makeEntity(await fx.makeClientRow(label), `${label} Co`);
    const { error } = await fx.admin
      .from('business_entities')
      .update({ enabled_modules: modules, sales_tax_enabled: salesTax })
      .eq('id', entityId);
    if (error) throw new Error(`configure: ${error.message}`);
    await fx.addMembership(entityId, user.id, 'client_owner');
    // Every client here gets a published P&L, so "the Overview shows no
    // statement cards" means the module hid them — not that there was nothing
    // to show. The report id is what the export specs need.
    const { reportId } = await seedPublishedStatement(fx, entityId, 'letter-and-pnl', { uploaded: [] });
    return { user, entityId, reportId };
  }

  async function signIn(page: import('@playwright/test').Page, email: string) {
    await page.goto('/signin');
    await page.fill('#email', email);
    await page.fill('#password', PASSWORD);
    await page.getByRole('button', { name: /^sign in$/i }).click();
    await expect(page).toHaveURL(/\/dashboard/);
  }

  // The two figures a sales-tax-only client's Overview is built from: what the
  // register rang up, and what was paid on it. Written straight to the tables
  // because the point is the portal's reading of them, not the pipeline.
  async function seedSalesAndFilings(entityId: string) {
    const published = new Date().toISOString();
    const months = [
      { start: '2026-06-01', end: '2026-06-30', net: 54210, tax: 4607.85 },
      { start: '2026-07-01', end: '2026-07-31', net: 56990.35, tax: 4844.18 },
    ];
    for (const month of months) {
      const { error } = await fx.admin.from('sales_reports').insert({
        business_entity_id: entityId, source_system: 'clover', period_start: month.start,
        period_end: month.end, currency: 'USD', net_sales: month.net, tax_collected: month.tax,
        source: 'firm_document', status: 'published', published_at: published,
      });
      if (error) throw new Error(`insert sales report: ${error.message}`);
      const { error: filingError } = await fx.admin.from('tax_obligations').insert({
        business_entity_id: entityId, tax_type: 'sales', period_start: month.start,
        period_end: month.end, due_date: '2026-08-20', filing_status: 'filed',
        amount_payable: month.tax, amount_paid: month.tax, status: 'paid',
        source: 'firm_document', published_at: published,
      });
      if (filingError) throw new Error(`insert obligation: ${filingError.message}`);
    }
  }

  test('a sales-tax-only client gets Sales Taxes and Nick, and nothing else', async ({ page }) => {
    // Visits four routes this run has not compiled yet; each first request
    // costs seconds on the dev server, which is real work rather than waiting.
    test.slow();
    const { user, entityId } = await clientOn('salesonly', { bookkeeping: false, income_taxes: false }, true);
    await seedSalesAndFilings(entityId);
    await signIn(page, user.email);

    const nav = page.getByRole('complementary', { name: /navigation/i });
    await expect(nav.getByRole('link', { name: 'Sales Taxes', exact: true })).toBeVisible();
    await expect(nav.getByRole('link', { name: /ask nick/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /expenses/i })).toHaveCount(0);
    await expect(nav.getByRole('link', { name: /income taxes/i })).toHaveCount(0);
    await expect(nav.getByRole('link', { name: /financial statements/i })).toHaveCount(0);

    // The Overview is the home of every package, so it stays — but its cards
    // are module-scoped too. This is the half the nav check misses: the page
    // kept rendering Profit & Loss KPIs for a client with no Profit & Loss.
    const main = page.getByRole('main');
    await expect(main.getByText(/reminders & obligations/i)).toBeVisible();
    // And in their place, the two this client's engagement is made of.
    await expect(main.getByRole('heading', { name: 'Net sales' })).toBeVisible();
    await expect(main.getByRole('heading', { name: 'Sales tax paid' })).toBeVisible();
    await expect(main.getByText('Cost of goods sold')).toHaveCount(0);
    await expect(main.getByText('Net income')).toHaveCount(0);
    await expect(main.getByText(/revenue vs (costs and|operating) expenses/i)).toHaveCount(0);
    await expect(main.getByText(/income tax, projected/i)).toHaveCount(0);

    // The link is gone; the URL has to be gone too. Asserted on what renders
    // rather than the status code: notFound() inside a streamed Server
    // Component does not reliably change the HTTP status, which is why every
    // other 404 assertion in this suite targets a route handler.
    for (const path of ['/expenses', '/taxes/income', '/statements/profit-and-loss', '/statements/balance-sheet']) {
      await page.goto(path);
      await expect(page.getByText(/could not be found/i), path).toBeVisible();
    }
  });

  test('a bookkeeping client with the income-tax add-on gets everything except Sales Taxes', async ({ page }) => {
    test.slow();
    const { user } = await clientOn('bookkeeping', { bookkeeping: true, income_taxes: true }, false);
    await signIn(page, user.email);

    const nav = page.getByRole('complementary', { name: /navigation/i });
    await expect(nav.getByRole('link', { name: /expenses/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /income taxes/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Sales Taxes', exact: true })).toHaveCount(0);

    await page.goto('/taxes/sales');
    await expect(page.getByText(/could not be found/i)).toBeVisible();

    await page.goto('/expenses');
    await expect(page.getByRole('heading', { name: /expenses/i }).first()).toBeVisible();

    // And the Overview keeps the statement cards this client did buy.
    await page.goto('/dashboard');
    await expect(page.getByRole('main').getByRole('article').filter({ hasText: 'Cost of goods sold' })).toBeVisible();
  });

  test('the Balance Sheet and Income Taxes are add-ons a bookkeeping client may not have bought', async ({ page }) => {
    test.slow();
    // The books alone: the Profit & Loss and Expenses, nothing sold on top. A
    // balance sheet is published anyway, because the point is that the portal
    // withholds it — the nav, the page and both exports.
    const { user, entityId } = await clientOn('booksonly', { bookkeeping: true, income_taxes: false, balance_sheet: false }, false);
    const { reportId: balanceSheetId } = await seedPublishedStatement(fx, entityId, 'balance-sheet', { uploaded: [] });
    await signIn(page, user.email);

    const nav = page.getByRole('complementary', { name: /navigation/i });
    await expect(nav.getByRole('link', { name: /expenses/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /income taxes/i })).toHaveCount(0);
    await nav.getByRole('button', { name: /financial statements/i }).click();
    await expect(nav.getByRole('link', { name: /profit & loss/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /balance sheet/i })).toHaveCount(0);

    for (const path of ['/statements/balance-sheet', '/taxes/income']) {
      await page.goto(path);
      await expect(page.getByText(/could not be found/i), path).toBeVisible();
    }
    for (const format of ['csv', 'pdf']) {
      const response = await page.request.get(`/api/reports/${balanceSheetId}/${format}`);
      expect(response.status(), format).toBe(404);
    }

    // Sold, the same statement is one click away.
    const { error } = await fx.admin
      .from('business_entities')
      .update({ enabled_modules: { bookkeeping: true, income_taxes: false, balance_sheet: true } })
      .eq('id', entityId);
    if (error) throw new Error(`sell the add-on: ${error.message}`);
    await page.goto('/statements/balance-sheet');
    await expect(page.getByRole('heading', { name: /balance sheet/i }).first()).toBeVisible();
    expect((await page.request.get(`/api/reports/${balanceSheetId}/csv`)).status()).toBe(200);
  });

  test('a client without bookkeeping cannot export the statement either', async ({ page }) => {
    test.slow();
    // The pages 404, but the export routes are the way around them: they
    // answer on a report id alone, and a firm that stops selling bookkeeping
    // would otherwise leave every published statement one URL away. Asserted
    // on the status code, which route handlers report honestly.
    const { user, reportId } = await clientOn('noexport', { bookkeeping: false, income_taxes: true }, false);
    await signIn(page, user.email);

    for (const format of ['csv', 'pdf']) {
      const response = await page.request.get(`/api/reports/${reportId}/${format}`);
      expect(response.status(), format).toBe(404);
    }

    // The transactions behind a P&L account (0026) are the same statement one
    // level down: give one line a published ledger, and its CSV must stay shut
    // until bookkeeping is sold.
    const { data: report } = await fx.admin.from('financial_reports').select('business_entity_id, period_start, period_end').eq('id', reportId).single();
    const { data: lines } = await fx.admin
      .from('financial_statement_lines')
      .select('id, parent_line_id, account_name, current, is_section, is_total')
      .eq('report_id', reportId);
    const parents = new Set((lines ?? []).map((l) => l.parent_line_id));
    const leaf = (lines ?? []).find((l) => !l.is_section && !l.is_total && l.current !== null && l.current !== 0 && !parents.has(l.id));
    if (!report || !leaf?.current) throw new Error('no account line to give a ledger');
    const amount = leaf.current;
    const { data: ledger } = await fx.admin
      .from('general_ledgers')
      .insert({ business_entity_id: report.business_entity_id, period_start: report.period_start, period_end: report.period_end, status: 'published', published_at: new Date().toISOString() })
      .select('id')
      .single();
    const { data: account } = await fx.admin
      .from('ledger_accounts')
      .insert({ ledger_id: ledger!.id, business_entity_id: report.business_entity_id, name: leaf.account_name, position: 0, total: amount, transaction_count: 1, client_visible: true })
      .select('id')
      .single();
    await fx.admin.from('ledger_transactions').insert({
      ledger_id: ledger!.id, account_id: account!.id, business_entity_id: report.business_entity_id,
      txn_date: report.period_end, txn_type: 'Expense', name: 'Vendor', amount, position: 0,
    });
    expect((await page.request.get(`/api/ledger/lines/${leaf.id}/csv`)).status()).toBe(404);
    await fx.admin.from('business_entities').update({ enabled_modules: { bookkeeping: true, income_taxes: true } }).eq('id', report.business_entity_id);
    expect((await page.request.get(`/api/ledger/lines/${leaf.id}/csv`)).status()).toBe(200);
  });
});
