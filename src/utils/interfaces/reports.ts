import { INews } from "./news";

export interface IReportQuake {
  eventId: number;
  eventDate: string;
  magnitude: number;
  depth: number;
  lat: number;
  lng: number;
  location: string;
  region_slug: string | null;
  province: string | null;
  news: Pick<INews, "id" | "title" | "slug" | "created_at"> | null;
}

interface IReportCommon {
  from: string;
  until: string;
  complete: boolean;
  total: number;
  felt: number;
  strong: number;
  baseline: number;
  magnitudes: { label: string; count: number }[];
  max: IReportQuake | null;
  largest: IReportQuake[];
  provinces: { slug: string; name: string; count: number; max: number }[];
  province_count: number;
  outside_provinces: number;
  swarms: {
    region_slug: string;
    name: string;
    type: "swarm" | "aftershock";
    count: number;
    max_magnitude: number;
    news: Pick<INews, "id" | "title" | "slug" | "created_at">;
  }[];
  earthquakes: IReportQuake[];
  prev: string | null;
  next: string | null;
}

/** /api/reports/daily/{tarih|bugun} */
export interface IDailyReport extends IReportCommon {
  type: "daily";
  date: string;
  is_today: boolean;
  hourly: number[];
  week: string;
}

/** /api/reports/weekly/{tarih} */
export interface IWeeklyReport extends IReportCommon {
  type: "weekly";
  week: string;
  week_end: string;
  days: { date: string; count: number; felt: number; max: number | null }[];
}
