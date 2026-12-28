import dayjs from "dayjs";
import "dayjs/locale/tr";
import { IEarthquake } from "../interfaces/earthquakes";
import { districtOf, locative } from "./place";
import { generateAssetsUrl, generateImageUrl, generateNewsLink } from "./urls";

const magnitudeText = (earthquake: IEarthquake) =>
  Number(earthquake?.magnitude ?? 0).toFixed(1);

const depthText = (earthquake: IEarthquake) =>
  String(Math.round(Number(earthquake?.depth ?? 0) * 10) / 10);

/**
 * Tarih ve saat başlığı benzersiz yapar: aynı yerde aynı büyüklükte yüzlerce deprem olabiliyor.
 * Aramalar "ilçe/köy + deprem" kalıbında geldiği için il ve ilçe başta, Türkçe yazımıyla durur:
 * "Van Muradiye'de deprem: 2.3, YALINDUZ (24 Aralık 2026 13:09)". Köy adı Kandilli yazımıyla kalır.
 * İli olmayan (deniz, yurt dışı) kayıtlarda konum olduğu gibi yazılır.
 */
export const earthquakeTitle = (earthquake: IEarthquake) => {
  const date = dayjs(earthquake?.eventDate).locale("tr").format("D MMMM YYYY HH:mm");
  const province = earthquake?.province;
  if (!province) {
    return `${earthquake?.location} ${magnitudeText(earthquake)} büyüklüğünde deprem (${date})`;
  }

  const { place, district } = districtOf(earthquake.location);
  const where = district ? `${province} ${locative(district)}` : locative(province);
  return `${where} deprem: ${magnitudeText(earthquake)}${place ? `, ${place}` : ""} (${date})`;
};

/** Yalnızca veriden çıkan bilgi. */
export const earthquakeDescription = (earthquake: IEarthquake) => {
  const date = dayjs(earthquake?.eventDate).locale("tr").format("D MMMM YYYY, HH:mm");
  return `${date} (TSİ): ${earthquake?.location} merkezli ${magnitudeText(earthquake)} büyüklüğünde deprem. Derinlik ${depthText(earthquake)} km. Kaynak: ${earthquake?.provider || "Kandilli Rasathanesi"}.`;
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
