"use client";

const EMOJI_OPTIONS = [
  { emoji: "🎉", label: "Party" },
  { emoji: "🥂", label: "Cheers" },
  { emoji: "❤️", label: "Love" },
  { emoji: "💖", label: "Heart" },
  { emoji: "🏀", label: "Sports" },
  { emoji: "📸", label: "Photo" },
  { emoji: "✨", label: "Sparkle" },
];

interface EmojiSelectorProps {
  selected: string | null;
  onChange: (emoji: string | null) => void;
}

export default function EmojiSelector({ selected, onChange }: EmojiSelectorProps) {
  return (
    <div className="flex items-center gap-2.5">
      {EMOJI_OPTIONS.map(({ emoji, label }) => (
        <button
          key={emoji}
          type="button"
          title={label}
          onClick={() => onChange(selected === emoji ? null : emoji)}
          className={`flex h-11 w-11 items-center justify-center rounded-full text-lg transition-all duration-200 ${
            selected === emoji
              ? "scale-110 bg-white shadow-md ring-2 ring-indigo-300"
              : "bg-white/40 hover:bg-white/70 hover:scale-105"
          }`}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
