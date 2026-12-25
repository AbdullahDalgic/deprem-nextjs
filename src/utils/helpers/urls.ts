import dayjs from "dayjs";
import { formatTr } from "./date";
import { IEarthquake } from "../interfaces/earthquakes";
import { INews } from "../interfaces/news";
import { API_URL, SITE_URL } from "../constants";

export const generateSearchLink = (term: string = "") => {
  if (!term || !term.trim()) {
    return `/ara`;
  }
  
  // Trim ve normalize et
  term = term.trim();
  
  // URL encoding yap (Türkçe karakterler dahil)
  const encodedTerm = encodeURIComponent(term);
  
  return `/ara?q=${encodedTerm}`;
};

export const generateImageUrl = (imagePath?: string | null) => {
  // Görseli üretilemeyen haber (ör. kart servisi kapalıyken açılan dizi haberi) sayfayı çökertmesin.
  if (!imagePath) {
    return generateAssetsUrl("/assets/img/logo/og-default.png");
  }

  if (imagePath.startsWith(API_URL)) {
    return imagePath;
  }

  if (!imagePath.startsWith("/")) {
    imagePath = `/${imagePath}`;
  }

  return API_URL + imagePath;
};

export const generateAssetsUrl = (imagePath: string) => {
  if (imagePath.startsWith(SITE_URL)) {
    return imagePath;
  }

  if (!imagePath.startsWith("/")) {
    imagePath = `/${imagePath}`;
  }

  return SITE_URL + imagePath;
};

export const generateEarthquakeLink = (earthquake: IEarthquake) => {
  const { eventId = "", eventDate = "" } = earthquake;
  const folder = dayjs(eventDate).format("YYYY-MM-DD");

  return `/depremler/${folder}/${eventId}`;
};

/** Günlük özet: /depremler/2026-12-22; haftalık: /depremler/hafta/2026-12-21 (pazartesi). */
export const generateDailyReportLink = (date: string) => `/depremler/${date}`;
export const generateWeeklyReportLink = (monday: string) => `/depremler/hafta/${monday}`;

/** İl sayfası: /depremler/il/van. */
export const generateProvinceLink = (slug: string) => `/depremler/il/${slug}`;

/** İlçe sayfası: /depremler/il/van/muradiye. */
export const generateDistrictLink = (province: string, district: string) =>
  `/depremler/il/${province}/${district}`;

/** Aylık rapor: /depremler/ay/2026-12; yıllık rapor: /depremler/yil/2026. */
export const generateMonthlyReportLink = (month: string) => `/depremler/ay/${month}`;
export const generateYearlyReportLink = (year: string) => `/depremler/yil/${year}`;

export const generateNewsLink = (news: INews) => {
  const folder = formatTr(news?.created_at, "YYYY-MM-DD");
  return `/haberler/${folder}/${news?.slug}`;
};

/** Göreli yolu site adresine çevirir: canonical, og:url ve JSON-LD mutlak URL ister. */
export const absoluteUrl = (path: string = "/") => {
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  return SITE_URL + (path.startsWith("/") ? path : `/${path}`);
};

/** Yayıncı logosu (şema): kare, opak, 512 px. */
export const LOGO_URL = `${SITE_URL}/icon-512.png`;
