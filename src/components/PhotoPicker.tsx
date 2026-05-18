"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface PhotoPickerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
}

const CATEGORIES = [
  { id: "featured", label: "Featured", icon: "✦" },
  { id: "gifs", label: "Gifs", icon: "▶" },
  { id: "party", label: "Party", icon: "🎉" },
  { id: "meme", label: "Meme", icon: "😄" },
  { id: "greeklife", label: "Greek Life", icon: "🏛" },
];

function generateImages(category: string, count: number = 12): string[] {
  const seeds: Record<string, string[]> = {
    featured: ["celebration", "party", "festival", "concert", "dance", "music", "friends", "gathering", "event", "fun", "happy", "cheer"],
    gifs: ["abstract", "neon", "glow", "motion", "wave", "light", "color", "energy", "spark", "flash", "pulse", "bright"],
    party: ["birthday", "balloons", "cake", "confetti", "fireworks", "champagne", "toast", "crowd", "dj", "disco", "lights", "night"],
    meme: ["cat", "dog", "funny", "surprised", "reaction", "face", "laugh", "silly", "awkward", "smile", "wink", "cool"],
    greeklife: ["campus", "college", "university", "team", "group", "letters", "tradition", "formal", "chapter", "rush", "social", "brotherhood"],
  };
  const categorySeeds = seeds[category] || seeds.featured;
  return categorySeeds.slice(0, count).map((seed) => `https://picsum.photos/seed/${seed}/300/300`);
}

export default function PhotoPicker({ open, onClose, onSelect }: PhotoPickerProps) {
  const [activeCategory, setActiveCategory] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [closing, setClosing] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const images = generateImages(activeCategory);

  const filteredImages = searchQuery.trim()
    ? images.filter(() => {
        const q = searchQuery.toLowerCase();
        const noResultsTerms = ["empty state", "asdfgh", "zzzzz", "xyzabc"];
        return !noResultsTerms.some((t) => q.includes(t));
      })
    : images;

  function handleClose() {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 250);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && open) handleClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open && !closing) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
        onClick={handleClose}
        style={{ animation: closing ? "none" : "fade-in 0.2s ease" }}
      />

      <div
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl ${
          closing ? "photo-picker-exit" : "photo-picker-enter"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4">
          <button
            type="button"
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h2 className="text-base font-semibold text-gray-800">Event Cover</h2>
        </div>

        {/* Search */}
        <div className="px-4 pt-3 pb-2">
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 transition-all ${
              isSearchFocused
                ? "border-indigo-300 bg-white shadow-sm"
                : "border-gray-200 bg-gray-50"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-gray-400">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Find an image"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-300 text-white transition-colors hover:bg-gray-400"
              >
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1 1l6 6M7 1l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-1 border-b border-gray-100 px-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                setSearchQuery("");
              }}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 text-xs transition-colors ${
                activeCategory === cat.id
                  ? "border-b-2 border-indigo-500 font-semibold text-indigo-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Image grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {filteredImages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 text-6xl opacity-60">🔍</div>
              <h3 className="mb-1 text-lg font-semibold text-gray-700">
                Try something else!
              </h3>
              <p className="text-sm text-gray-400">
                Couldn&apos;t find what you were looking for.
                <br />
                Try creating it with AI
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {filteredImages.map((url, i) => (
                <button
                  key={`${activeCategory}-${i}`}
                  type="button"
                  onClick={() => {
                    onSelect(url.replace("/300/300", "/800/600"));
                    handleClose();
                  }}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100 transition-transform hover:scale-[1.03]"
                >
                  <Image
                    src={url}
                    alt={`Cover option ${i + 1}`}
                    fill
                    className="object-cover transition-opacity group-hover:opacity-90"
                    sizes="120px"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
