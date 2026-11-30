"use client";

import { useEffect, useRef, useState } from "react";
import { matchTabs, type TabId } from "./nav";
import { Icon } from "./ui";

export default function CommandPalette({ onClose, onGo }: { onClose: () => void; onGo: (id: TabId) => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const items = matchTabs(q);
  const active = Math.min(sel, Math.max(0, items.length - 1));

  useEffect(() => {
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Jump to a section" onMouseDown={(e) => e.stopPropagation()}>
        <div className="palette-input">
          <Icon name="search" size={18} />
          <input
            ref={inputRef}
            value={q}
            placeholder="Jump to… try “work”, “grades” or EXP"
            aria-controls="palette-list"
            aria-activedescendant={items[active] ? `pal-${items[active].id}` : undefined}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              else if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((s) => Math.min(items.length - 1, s + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((s) => Math.max(0, s - 1));
              } else if (e.key === "Enter" && items[active]) {
                onGo(items[active].id);
              }
            }}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette-list" id="palette-list" role="listbox">
          {items.length === 0 && <li className="palette-empty">No matching section</li>}
          {items.map((t, i) => (
            <li
              key={t.id}
              id={`pal-${t.id}`}
              role="option"
              aria-selected={i === active}
              className={i === active ? "is-active" : ""}
              onMouseEnter={() => setSel(i)}
              onClick={() => onGo(t.id)}
            >
              <span className="palette-code">{t.code}</span>
              <span className="palette-name">{t.name}</span>
              <span className="palette-hint">{t.hint}</span>
              <Icon name="chevron" size={14} />
            </li>
          ))}
        </ul>
        <div className="palette-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>1</kbd>–<kbd>7</kbd> jump directly
          </span>
        </div>
      </div>
    </div>
  );
}
