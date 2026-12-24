import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import "dayjs/locale/tr";

dayjs.extend(utc);
dayjs.extend(timezone);

export const SITE_TIMEZONE = "Europe/Istanbul";

/**
 * API'nin UTC verdiği anı (created_at vb.) ziyaretçinin saat diliminden bağımsız, Türkiye saatiyle biçimlendirir.
 * eventDate gibi saat dilimsiz alanlar zaten Türkiye saatidir; onlara uygulanmaz, yoksa saat kayar.
 */
export const formatTr = (date: string | Date | undefined, format: string) =>
  dayjs(date).tz(SITE_TIMEZONE).locale("tr").format(format);

/** Saat dilimsiz Türkiye saatini (eventDate) gerçek ana çevirir; "şu an" ile karşılaştırmak için. */
export const parseTr = (date: string) => dayjs.tz(date, SITE_TIMEZONE);

/**
 * Makinelerin okuduğu tarih (JSON-LD, <time dateTime>). Saat dilimsiz Türkiye saatine +03:00 ekler;
 * "Z" ya da ofset taşıyan tarihleri olduğu gibi bırakır.
 */
export const isoTr = (date?: string | null) =>
  date && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}(:\d{2})?$/.test(date) ? parseTr(date).format() : date || "";
