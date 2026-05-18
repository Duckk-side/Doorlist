"use client";

import { useState } from "react";
import Image from "next/image";
import { EventData } from "@/lib/types";
import FloatingEmojis from "./FloatingEmojis";
import RSVPButton from "./RSVPButton";
import InviteButton from "./InviteButton";
import MapPreview from "./MapPreview";

function formatEventDate(start: string, end: string | null): string {
  const s = new Date(start);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const dayName = days[s.getDay()];
  const month = months[s.getMonth()];
  const date = s.getDate();

  let hours = s.getHours();
  const mins = s.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const timeStr = `${hours}:${mins.toString().padStart(2, "0")}${ampm}`;

  if (!end) {
    return `${dayName}, ${month} ${date} · ${timeStr}`;
  }

  const e = new Date(end);
  const endDate = e.getDate();
  let endHours = e.getHours();
  const endMins = e.getMinutes();
  const endAmpm = endHours >= 12 ? "PM" : "AM";
  endHours = endHours % 12 || 12;
  const endTimeStr = `${endHours}:${endMins.toString().padStart(2, "0")}`;

  if (s.toDateString() === e.toDateString()) {
    return `${dayName}, ${month} ${date} · ${timeStr} - ${endTimeStr}${endAmpm}`;
  }

  return `${dayName}, ${month} ${date} - ${endDate} · ${timeStr} - ${endTimeStr}${endAmpm}`;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function EventView({ event }: { event: EventData }) {
  const [descExpanded, setDescExpanded] = useState(false);

  const mainHost = event.hosts[0];
  const descriptionLong = (event.description?.length ?? 0) > 150;

  return (
    <div className="gradient-bg relative min-h-screen">
      {event.emoji && <FloatingEmojis emoji={event.emoji} />}

      <div className="page-center relative z-20">
        <div className="card-container glass-card">
          {/* Header */}
          <div className="flex flex-col gap-10 md:flex-row md:gap-12">
            {/* Left: Event info */}
            <div className="flex flex-1 flex-col gap-7">
              {/* Host badge */}
              {mainHost && (
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: mainHost.avatar_color }}
                  >
                    {getInitials(mainHost.name)}
                  </div>
                  <span className="text-sm font-medium text-gray-500">{mainHost.name}</span>
                </div>
              )}

              {/* Title */}
              <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
                {event.title}
              </h1>

              {/* Date */}
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-800 text-white">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                    <rect x="1" y="2" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M1 6h14" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M5 1v2M11 1v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <p className="text-sm font-medium text-gray-800">
                  {formatEventDate(event.start_time, event.end_time)}
                </p>
              </div>

              {/* Location */}
              {event.location && (
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white">
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                      <path d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5zm0 6.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="currentColor"/>
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-800">{event.location}</p>
                </div>
              )}
            </div>

            {/* Right: Cover Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl md:w-72 lg:w-80">
              <Image
                src={event.cover_image_url}
                alt={event.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 320px"
                unoptimized
                priority
              />
            </div>
          </div>

          {/* Divider */}
          <div className="my-10 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

          {/* Map + About */}
          <div className="grid gap-10 md:grid-cols-2">
            {/* Map */}
            {event.location && (
              <MapPreview location={event.location} />
            )}

            {/* About & Actions */}
            <div className="flex flex-col gap-6">
              {event.description && (
                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">About</h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {descExpanded || !descriptionLong
                      ? event.description
                      : event.description.slice(0, 150) + "..."}
                  </p>
                  {descriptionLong && (
                    <button
                      type="button"
                      onClick={() => setDescExpanded(!descExpanded)}
                      className="mt-2 rounded-lg border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50"
                    >
                      {descExpanded ? "See Less" : "See More"}
                    </button>
                  )}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex items-center gap-8 pt-4">
                <RSVPButton />
                <InviteButton />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
