"use client";

import { useState, useId, useRef } from "react";
import { CopyButton } from "@/components/CopyButton";
import { StatusBadge } from "@/components/StatusBadge";

export interface CodeExampleTab {
  id: string;
  label: string;
  language: string;
  filename: string;
  code: string;
  note?: string;
}

export function CodeTabs({
  tabs,
  title = "Illustrative API Integration",
  ariaLabel = "Code examples by language",
}: {
  tabs: CodeExampleTab[];
  title?: string;
  ariaLabel?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const instanceId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeTab = tabs[activeIndex] ?? tabs[0];

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="overflow-hidden rounded border border-[#27272A] bg-[#111114]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] bg-[#18181B] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-medium text-[#FAFAFA]">
            {title}
          </span>
          <StatusBadge status="demo" label="Illustrative HTTP" />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            {activeTab.language}
          </span>
          <CopyButton
            text={activeTab.code}
            label={`Copy ${activeTab.label} code example`}
          />
        </div>
      </div>

      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex overflow-x-auto border-b border-[#27272A] bg-[#111114]"
      >
        {tabs.map((tab, index) => {
          const isSelected = index === activeIndex;
          const tabId = `${instanceId}-tab-${tab.id}`;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative shrink-0 px-4 py-2.5 font-mono text-xs transition-colors duration-150 ${
                isSelected
                  ? "text-[#F59E0B] after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-[#F59E0B]"
                  : "text-[#A1A1AA] hover:text-[#FAFAFA]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => {
        const isSelected = index === activeIndex;
        const tabId = `${instanceId}-tab-${tab.id}`;
        const panelId = `${instanceId}-panel-${tab.id}`;
        return (
          <div
            key={tab.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            hidden={!isSelected}
            tabIndex={isSelected ? 0 : undefined}
          >
            <div className="flex items-center justify-between border-b border-[#27272A]/60 bg-[#09090B]/60 px-4 py-1.5 font-mono text-[11px] text-[#A1A1AA]">
              <span>{tab.filename}</span>
              <span>Selected: {tab.label}</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#FAFAFA]">
              <code>{tab.code}</code>
            </pre>
            {tab.note ? (
              <div className="border-t border-[#27272A] bg-[#18181B]/60 px-4 py-2 text-xs text-[#A1A1AA]">
                {tab.note}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
