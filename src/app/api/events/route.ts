import { NextResponse } from "next/server";
import { createEvent } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title?.trim() || !body.hosts?.length || !body.start_time) {
      return NextResponse.json(
        { error: "Missing required fields: title, hosts, start_time" },
        { status: 400 },
      );
    }

    const event = await createEvent({
      title: body.title.trim(),
      hosts: body.hosts,
      start_time: body.start_time,
      end_time: body.end_time ?? null,
      location: body.location ?? null,
      description: body.description ?? null,
      cover_image_url: body.cover_image_url ?? "https://picsum.photos/seed/default/800/600",
      emoji: body.emoji ?? null,
    });

    return NextResponse.json({ id: event.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to create event:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
