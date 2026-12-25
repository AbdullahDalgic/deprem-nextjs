import API from "./apiConfig";
import { IDistrictListItem } from "../interfaces/provinces";

/** İlin kaydı olan bütün ilçeleri; alınamazsa boş döner, sayfa ilçe bağlantıları olmadan açılır. */
export async function fetchDistricts(province: string): Promise<IDistrictListItem[]> {
  const { data } = await API.get(`/provinces/${province}/districts`, {
    params: { all: 1 },
    next: { revalidate: 3600 },
  });
  return Array.isArray(data) ? data : [];
}
