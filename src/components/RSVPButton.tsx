"use client";

import { useState, useRef, useEffect } from "react";
import { RSVPStatus } from "@/lib/types";

const RSVP_OPTIONS: { value: RSVPStatus; label: string; icon: string }[] = [
  { value: "going", label: "Going", icon: "🔥" },
  { value: "maybe", label: "Maybe", icon: "🤔" },
  { value: "cant_go", label: "Can't Go", icon: "😢" },
];

export default function RSVPButton() {
  const [status, setStatus] = useState<RSVPStatus>(null);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const currentOption = RSVP_OPTIONS.find((o) => o.value === status);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex flex-col items-center gap-1.5"
      >
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-all ${
            status
              ? "bg-amber-100 shadow-md"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          {currentOption?.icon || "🔥"}
        </span>
        <span className="text-xs font-medium text-gray-600">
          {currentOption?.label || "RSVP"}
        </span>
      </button>

      {open && (
        <div className="absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5 fade-in">
          <div className="flex gap-1">
            {RSVP_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setStatus(opt.value);
                  setOpen(false);
                }}
                className={`flex flex-col items-center gap-1 rounded-lg px-4 py-2.5 transition-colors ${
                  status === opt.value
                    ? "bg-indigo-50 text-indigo-700"
                    : "hover:bg-gray-50"
                }`}
              >
                <span className="text-xl">{opt.icon}</span>
                <span className="text-xs font-medium">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
