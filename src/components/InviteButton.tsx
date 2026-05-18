"use client";

import { useState } from "react";

export default function InviteButton() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = window.location.href;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleCopy}
        className="flex flex-col items-center gap-1.5"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 text-white shadow-md transition-transform hover:scale-105 active:scale-95">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path
              d="M11 5v12M5 11l6-6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-xs font-medium text-gray-600">Invite</span>
      </button>

      {copied && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-medium text-white shadow-lg toast-enter">
          Link copied!
        </div>
      )}
    </div>
  );
}
