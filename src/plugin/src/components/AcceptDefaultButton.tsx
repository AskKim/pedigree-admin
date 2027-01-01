/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: The accept-default button on each Getting Started card, owned by the admin plugin.
 * PART 2 — FOR AI / DEVELOPERS:
 *
 * Moved out of `src/components/gettingStarted/GettingStartedSteps.tsx` so the plugin owns its own button
 * markup and label text. The host keeps the decision logic and passes the label, disabled state and
 * onAccept callback.
 */

import React from 'react';

export const KEEP_DEFAULT_LABEL = 'Keep default';
export const FINISH_EMPTY_WORKSPACE_LABEL = 'Finish with empty workspace';
export const FINISH_SAMPLE_HERD_LABEL = 'Finish with sample herd';

export function AcceptDefaultButton({
  label,
  disabled = false,
  onAccept,
}: {
  readonly label: string;
  readonly disabled?: boolean;
  readonly onAccept: () => void;
}): React.ReactElement {
  return (
    <button
      type="button"
      data-accept-default=""
      onClick={onAccept}
      disabled={disabled}
      className="shrink-0 max-w-[55%] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[var(--workspace-border)] px-2.5 py-1.5 text-[11px] font-semibold leading-tight text-[var(--workspace-ink)] hover:bg-[var(--workspace-subtle)] disabled:opacity-50"
    >
      {label}
    </button>
  );
}
