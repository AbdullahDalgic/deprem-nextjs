import API from "./apiConfig";

const RETRY_DELAYS = [500, 1500];

/**
 * Detay sayfası verisi. API "yok" derse (404) null döner; sayfa notFound() gösterebilir.
 * Yoğunluk (429), sunucu hatası ya da zaman aşımı "yok" demek değildir: kısa aralıkla yeniden denenir,
 * yine olmazsa hata fırlatılır. Böylece yeni paylaşılan bir haber yanlışlıkla 404 görünmez.
 *
 * fresh: veri önbelleğe alınmaz. Varsayılan önbellek süresi dolunca ilk ziyaretçiye (çoğu zaman Googlebot) eski
 * veriyi gösterip arkada yeniler; seyrek açılan il ve ilçe sayfalarında bu saatler öncesi olabiliyordu.
 */
export async function fetchDetail<T>(url: string, isValid: (data: any) => boolean, fresh = false): Promise<T | null> {
  for (let attempt = 0; ; attempt++) {
    // apiConfig hatayı reject etmez, XiorError olarak döndürür: durum kodu response içindedir.
    const result: any = await API.get(url, fresh ? { next: { revalidate: 0 } } : undefined);
    const status = result?.response?.status ?? result?.status;

    if (isValid(result?.data)) return result.data as T;
    if (status === 404 || (status >= 200 && status < 300)) return null;
    if (attempt >= RETRY_DELAYS.length) throw new Error(`API yanıt vermedi (${status ?? "bağlantı"}): ${url}`);

    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS[attempt]));
  }
}
