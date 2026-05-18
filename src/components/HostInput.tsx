"use client";

import { useState, useRef } from "react";
import { Host } from "@/lib/types";

const AVATAR_COLORS = [
  "#10b981", "#6366f1", "#f59e0b", "#ef4444", "#8b5cf6",
  "#ec4899", "#14b8a6", "#f97316", "#3b82f6", "#84cc16",
];

interface HostInputProps {
  hosts: Host[];
  onChange: (hosts: Host[]) => void;
}

export default function HostInput({ hosts, onChange }: HostInputProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function addHost() {
    const name = inputValue.trim();
    if (!name) return;

    const color = AVATAR_COLORS[hosts.length % AVATAR_COLORS.length];
    onChange([...hosts, { name, avatar_color: color }]);
    setInputValue("");
    setIsAdding(false);
  }

  function removeHost(index: number) {
    onChange(hosts.filter((_, i) => i !== index));
  }

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }

  return (
    <div className="space-y-2">
      {hosts.map((host, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-xl bg-white/60 px-4 py-2.5"
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: host.avatar_color }}
          >
            {getInitials(host.name)}
          </div>
          <span className="flex-1 text-sm font-medium text-gray-800">
            {host.name}
          </span>
          <button
            type="button"
            onClick={() => removeHost(i)}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200/80 text-gray-500 transition-colors hover:bg-gray-300 hover:text-gray-700"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path
                d="M1 1l8 8M9 1l-8 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      ))}

      {isAdding ? (
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addHost();
              if (e.key === "Escape") {
                setIsAdding(false);
                setInputValue("");
              }
            }}
            onBlur={() => {
              if (inputValue.trim()) addHost();
              else setIsAdding(false);
            }}
            placeholder="Host name"
            className="input-field flex-1"
            autoFocus
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setIsAdding(true);
            setTimeout(() => inputRef.current?.focus(), 0);
          }}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-700"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-dashed border-gray-400 text-xs">
            +
          </span>
          Add Host{hosts.length === 0 && <span className="text-red-400">*</span>}
        </button>
      )}
    </div>
  );
}
