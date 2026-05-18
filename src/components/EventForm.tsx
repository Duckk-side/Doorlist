"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Host } from "@/lib/types";
import HostInput from "./HostInput";
import DateTimePicker from "./DateTimePicker";
import EmojiSelector from "./EmojiSelector";
import PhotoPicker from "./PhotoPicker";
import FloatingEmojis from "./FloatingEmojis";

const DEFAULT_COVER = "https://picsum.photos/seed/event-default/800/600";

const QUICK_COVERS = [
  "https://picsum.photos/seed/cover1/800/600",
  "https://picsum.photos/seed/cover2/800/600",
  "https://picsum.photos/seed/cover3/800/600",
  "https://picsum.photos/seed/cover4/800/600",
  "https://picsum.photos/seed/cover5/800/600",
];

export default function EventForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [hosts, setHosts] = useState<Host[]>([]);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);
  const [showEndTime, setShowEndTime] = useState(false);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [emoji, setEmoji] = useState<string | null>(null);
  const [coverImage, setCoverImage] = useState(DEFAULT_COVER);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isValid = title.trim() && hosts.length > 0 && startTime;

  async function handleSubmit() {
    if (!isValid || submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          hosts,
          start_time: startTime!.toISOString(),
          end_time: endTime?.toISOString() || null,
          location: location.trim() || null,
          description: description.trim() || null,
          cover_image_url: coverImage,
          emoji,
        }),
      });

      if (!res.ok) throw new Error("Failed to create event");
      const { id } = await res.json();
      router.push(`/event/${id}`);
    } catch (err) {
      console.error("Failed to create event:", err);
      setSubmitting(false);
    }
  }

  return (
    <div className="gradient-bg relative min-h-screen">
      {emoji && <FloatingEmojis emoji={emoji} />}

      <div className="page-center relative z-20">
        <div className="card-container glass-card">
          <div className="flex flex-col gap-10 md:flex-row md:gap-12">
            {/* Left: Form */}
            <div className="flex flex-1 flex-col gap-7">
              {/* Title */}
              <div className="relative">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Event Title*"
                  className="w-full bg-transparent font-[family-name:var(--font-playfair)] text-4xl font-bold text-gray-900 outline-none placeholder:text-gray-300 md:text-[2.75rem] md:leading-tight"
                />
              </div>

              {/* Hosts */}
              <HostInput hosts={hosts} onChange={setHosts} />

              {/* Date/Time */}
              <div className="rounded-2xl bg-white/40 px-5 py-5">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex flex-col items-center gap-0">
                    <div className="h-2.5 w-2.5 rounded-full bg-gray-400" />
                    <div className="h-10 w-px border-l border-dashed border-gray-300" />
                    <div className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                  </div>
                  <div className="flex flex-1 flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Starts</span>
                      <DateTimePicker
                        value={startTime}
                        onChange={setStartTime}
                        label="Pick date & time"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Ends</span>
                      {showEndTime ? (
                        <DateTimePicker
                          value={endTime}
                          onChange={setEndTime}
                          label="Pick end time"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowEndTime(true)}
                          className="text-sm font-medium text-indigo-500 transition-colors hover:text-indigo-600"
                        >
                          Add End-Time
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl bg-white/40 px-5 py-5">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="shrink-0 text-gray-400">
                  <path d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5zm0 6.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="currentColor"/>
                </svg>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
              </div>

              {/* Description */}
              <div className="flex items-start gap-4 rounded-2xl bg-white/40 px-5 py-5">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-gray-400">
                  <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M5 5h6M5 8h6M5 11h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add description"
                  rows={1}
                  className="flex-1 resize-none bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                  onInput={(e) => {
                    const target = e.target as HTMLTextAreaElement;
                    target.style.height = "auto";
                    target.style.height = target.scrollHeight + "px";
                  }}
                />
              </div>

              {/* Emoji Selector */}
              <EmojiSelector selected={emoji} onChange={setEmoji} />

              {/* Submit */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!isValid || submitting}
                className={`mt-4 w-full rounded-2xl py-4 text-sm font-semibold tracking-wide transition-all ${
                  isValid
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-600 hover:shadow-indigo-300 active:scale-[0.98]"
                    : "cursor-not-allowed bg-gray-200 text-gray-400"
                }`}
              >
                {submitting ? "Creating..." : "Create Event"}
              </button>
            </div>

            {/* Right: Cover Image */}
            <div className="flex flex-col gap-4 md:w-72 lg:w-80">
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100"
              >
                <Image
                  src={coverImage}
                  alt="Event cover"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 320px"
                  unoptimized
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                  <span className="rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-gray-700 opacity-0 transition-opacity group-hover:opacity-100">
                    Change Cover
                  </span>
                </div>
              </button>

              {/* Quick thumbnails */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="1" y="1" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="6" cy="6" r="1.5" fill="currentColor"/>
                    <path d="M1 13l4-4 3 3 3-4 6 6H1v-1z" fill="currentColor" opacity="0.4"/>
                  </svg>
                </button>
                {QUICK_COVERS.map((url, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCoverImage(url)}
                    className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg transition-all ${
                      coverImage === url ? "ring-2 ring-indigo-400 ring-offset-1" : "hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={url}
                      alt={`Quick cover ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="48px"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <PhotoPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={setCoverImage}
      />
    </div>
  );
}
