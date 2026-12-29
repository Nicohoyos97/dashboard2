'use client';

import { Info } from 'lucide-react';
import { Tooltip } from 'radix-ui';
import { useState } from 'react';

// "How is this calculated" — an accessible tooltip (keyboard focusable,
// announced) rather than a title attribute. It also opens on click: Radix
// closes a tooltip on click and ignores touch hover, so without this a tap on
// a phone would show nothing. A tap elsewhere or Escape closes it.
export function InfoTip({ text, label }: { text: string; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Tooltip.Provider delayDuration={150}>
      <Tooltip.Root open={open} onOpenChange={setOpen}>
        <Tooltip.Trigger
          asChild
          onClick={(event) => {
            event.preventDefault(); // keeps Radix's own close-on-click from running
            setOpen(true);
          }}
        >
          <button
            type="button"
            aria-label={label}
            className="text-muted-foreground hover:text-ink focus-visible:ring-brand/40 inline-flex size-6 items-center justify-center rounded-full outline-none focus-visible:ring-3"
          >
            <Info className="size-3.5" aria-hidden="true" />
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="top"
            sideOffset={6}
            collisionPadding={12}
            className="border-line bg-card text-ink z-50 max-w-[260px] rounded-xl border px-3 py-2 text-small leading-[1.45] shadow-menu"
          >
            {text}
            <Tooltip.Arrow className="fill-card" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
