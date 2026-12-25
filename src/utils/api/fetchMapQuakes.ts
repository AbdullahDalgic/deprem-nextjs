import API from "./apiConfig";
import { IEarthquake } from "../interfaces/earthquakes";

/** Haritadaki son 100 deprem; alınamazsa harita noktasız çizilir. */
export async function fetchMapQuakes(): Promise<IEarthquake[]> {
  const { data } = await API.get("/earthquakes_list", { params: { limit: 100 }, next: { revalidate: 60 } });
  return Array.isArray(data?.data) ? data.data : [];
}
