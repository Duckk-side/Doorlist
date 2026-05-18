export interface Host {
  name: string;
  avatar_color: string;
}

export interface EventData {
  id: string;
  title: string;
  hosts: Host[];
  start_time: string;
  end_time: string | null;
  location: string | null;
  description: string | null;
  cover_image_url: string;
  emoji: string | null;
  created_at: string;
}

export type RSVPStatus = "going" | "maybe" | "cant_go" | null;
