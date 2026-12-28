import { IEarthquake } from "./earthquakes";

export interface INews {
  id: number;
  title: string;
  content: string;
  slug: string;
  image: string;
  image_map: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  meta_image: string;
  meta_url: string;
  views: number;
  earthquake_id: number;
  created_at: string;
  updated_at: string;
  earthquake?: IEarthquake;
  /** "dunya": dünyadan deprem haberi (depreme bağlı değildir). */
  category?: string | null;
  /** Deprem dizisinin canlı haberiyse dizi bilgisi (yalnızca haber detayında). */
  swarm?: INewsSwarm | null;
}

export interface INewsSwarm {
  id: number;
  region_slug: string;
  is_province?: boolean;
  type: "swarm" | "aftershock";
  status: string;
  count: number;
  max_magnitude: number;
  started_at: string;
  last_event_at: string;
  closed_at: string | null;
}
