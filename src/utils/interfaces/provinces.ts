import { IEarthquake } from "./earthquakes";
import { INews } from "./news";

/** /api/provinces listesindeki bir il. */
export interface IProvinceListItem {
  slug: string;
  name: string;
  locative: string;
  count_30d: number;
  max_30d: number | null;
  last_event_at: string | null;
}

export interface IProvinceSwarm {
  type: "swarm" | "aftershock";
  count: number;
  max_magnitude: number;
  started_at: string;
  last_event_at: string;
  news: Pick<INews, "id" | "title" | "slug" | "created_at">;
}

/** /api/provinces/{slug} yanıtı. */
export interface IProvinceSummary {
  province: { slug: string; name: string; locative: string };
  counts: {
    last_24h: number;
    last_7d: number;
    last_30d: number;
    last_365d: number;
    avg_30d: number;
  };
  daily_7d: { date: string; count: number; max: number | null }[];
  max_30d: IEarthquake | null;
  latest: IEarthquake | null;
  largest: IEarthquake[];
  data_since: string | null;
  active_swarm: IProvinceSwarm | null;
  news: INews[];
  generated_at: string;
}
