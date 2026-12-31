"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className={`type-ui inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-rc-line px-3.5 text-sm text-rc-muted transition-colors hover:border-rc-accent hover:text-rc-ink ${className}`}
    >
      {copied ? (
        <>
          <Check className="size-4 text-rc-accent" aria-hidden="true" />
          <span className="text-rc-ink">{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="size-4" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
