import { IEarthquake } from "../interfaces/earthquakes";
import { generateAssetsUrl, generateImageUrl, generateNewsLink } from "./urls";

export const earthquakeTitle = (earthquake: IEarthquake) => {
  return `${earthquake?.location} ${earthquake?.magnitude} Büyüklüğünde Deprem`;
};

export const earthquakeDescription = (earthquake: IEarthquake) => {
  return `${earthquake?.location} bölgesinde ${earthquake?.magnitude} büyüklüğünde deprem meydana geldi. Deprem hakkında detaylı bilgiyi buradan öğrenebilirsiniz.`;
};

/** Haberi olan depremde haber görseli (harita kartı), yoksa logo. Küçük depremler için görsel üretilmiyor. */
export const earthquakeMetaImage = (earthquake?: IEarthquake) => {
  const image = earthquake?.news?.meta_image || earthquake?.news?.image;
  if (image) {
    return generateImageUrl(image);
  }
  return generateAssetsUrl(`/assets/img/logo/logo.png`);
};

/** Haberi olan depremde asıl sayfa haberdir (karar 2); deprem sayfası canonical'ı habere verir. */
export const earthquakeCanonicalPath = (earthquake: IEarthquake, selfPath: string) => {
  return earthquake?.news?.slug ? generateNewsLink(earthquake.news) : selfPath;
};
