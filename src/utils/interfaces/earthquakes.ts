import { INews } from "./news";

export interface IEarthquake {
  id: number;
  eventId: number;
  location: string;
  provider: string;
  lat: number;
  lng: number;
  depth: number;
  magnitude: number;
  eventDate: string;
  created_at: string;
  updated_at: string;
  news?: INews;
  /** Bölge (il ya da deniz/yurt dışı) ve il adı; il sayfası bağlantısı için. Eski kayıtlarda boş olabilir. */
  region_slug?: string | null;
  province?: string | null;
}
