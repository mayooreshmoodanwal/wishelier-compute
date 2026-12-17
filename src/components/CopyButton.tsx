"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  text,
  label = "Copy code",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : label}
      className={`inline-flex min-h-8 items-center gap-1.5 rounded border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#A1A1AA] transition-colors duration-150 hover:border-[#52525B] hover:text-[#FAFAFA] ${className}`}
    >
      {copied ? (
        <>
          <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#22C55E]" />
          <span className="text-[#22C55E]">Copied</span>
        </>
      ) : (
        <>
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
