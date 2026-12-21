import dayjs from "dayjs";
import "dayjs/locale/tr";
import { IEarthquake } from "../interfaces/earthquakes";
import { generateAssetsUrl, generateImageUrl, generateNewsLink } from "./urls";

const magnitudeText = (earthquake: IEarthquake) =>
  Number(earthquake?.magnitude ?? 0).toFixed(1);

const depthText = (earthquake: IEarthquake) =>
  String(Math.round(Number(earthquake?.depth ?? 0) * 10) / 10);

/**
 * Tarih ve saat başlığı benzersiz yapar: aynı yerde aynı büyüklükte yüzlerce deprem olabiliyor.
 * Konum Kandilli yazımıyla kalır; aramalar "köy/ilçe + deprem" kalıbında geliyor.
 */
export const earthquakeTitle = (earthquake: IEarthquake) => {
  const date = dayjs(earthquake?.eventDate).locale("tr").format("D MMMM YYYY HH:mm");
  return `${earthquake?.location} ${magnitudeText(earthquake)} büyüklüğünde deprem (${date})`;
};

/** Yalnızca veriden çıkan bilgi. */
export const earthquakeDescription = (earthquake: IEarthquake) => {
  const date = dayjs(earthquake?.eventDate).locale("tr").format("D MMMM YYYY, HH:mm");
  return `${date} (TSİ): ${earthquake?.location} merkezli ${magnitudeText(earthquake)} büyüklüğünde deprem. Derinlik ${depthText(earthquake)} km. Kaynak: Kandilli Rasathanesi.`;
};

/** Haberi olan depremde haber görseli (harita kartı), yoksa logo. Küçük depremler için görsel üretilmiyor. */
export const earthquakeMetaImage = (earthquake?: IEarthquake) => {
  const image = earthquake?.news?.meta_image || earthquake?.news?.image;
  if (image) {
    return generateImageUrl(image);
  }
  return generateAssetsUrl(`/assets/img/logo/og-default.png`);
};

/** Haberi olan depremde asıl sayfa haberdir (karar 2); deprem sayfası canonical'ı habere verir. */
export const earthquakeCanonicalPath = (earthquake: IEarthquake, selfPath: string) => {
  return earthquake?.news?.slug ? generateNewsLink(earthquake.news) : selfPath;
};
