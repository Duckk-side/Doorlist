"use client";

import { useState, useEffect } from "react";

interface FloatingEmojisProps {
  emoji: string;
  count?: number;
}

interface EmojiItem {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  reverse: boolean;
}

export default function FloatingEmojis({ emoji, count = 8 }: FloatingEmojisProps) {
  const [emojis, setEmojis] = useState<EmojiItem[]>([]);

  useEffect(() => {
    setEmojis(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 90 + 5,
        top: Math.random() * 85 + 5,
        size: 20 + Math.random() * 16,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 3,
        reverse: Math.random() > 0.5,
      }))
    );
  }, [count]);

  if (emojis.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {emojis.map((e) => (
        <span
          key={e.id}
          className="absolute select-none"
          style={{
            left: `${e.left}%`,
            top: `${e.top}%`,
            fontSize: `${e.size}px`,
            animation: `${e.reverse ? "float-reverse" : "float"} ${e.duration}s ease-in-out ${e.delay}s infinite`,
            opacity: 0.7,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}
