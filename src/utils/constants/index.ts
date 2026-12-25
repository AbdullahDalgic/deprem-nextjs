// export const API_URL =
//   process.env.NODE_ENV !== "production"
//     ? "http://127.0.0.1:8000"
//     : "https://api.deprem.wiki";

export const API_URL = "https://api.deprem.wiki";
export const SITE_URL = "https://deprem.wiki";
export const EMAIL = "info@deprem.wiki";
export const AUTHOR = "Abdullah Dalgıç";
export const PUBLISHER = "Deprem Wiki";
export const APP_NAME = "Deprem Wiki";

export const SOCIAL = {
  facebook: "https://facebook.com/depremwiki",
  twitter: "https://twitter.com/depremwiki",
  instagram: "https://instagram.com/depremwiki",
  youtube: "https://www.youtube.com/@depremwiki",
};

export const APPS = {
  chrome:
    "https://chromewebstore.google.com/detail/mmnjeofgmfdjkfkaepmobggfkagnfhop",
  edge: "https://microsoftedge.microsoft.com/addons/detail/gapcedhhknejmfocgicgofkccgoeelnd",
  android: "https://play.google.com/store/apps/details?id=com.depremwiki.app",
  apple: "https://apps.apple.com/us/app/deprem-wiki/id6739726668",
};

export const META = {
  title: "Deprem Wiki | Türkiye ve Dünya'da meydana gelen son depremler",
  description:
    "Deprem Wiki, Türkiye ve Dünya'da meydana gelen son depremler hakkında bilgi alabileceğiniz bir platformdur.",
  keywords: "deprem, son depremler, deprem bilgileri, deprem wiki",
};

export const LOGO = {
  white: "/assets/img/logo/w_logo.svg",
  black: "/assets/img/logo/logo.svg",
  /** Kare, opak simge (şema/paylaşım için). */
  icon: "/icon-512.png",
};

export const PAGINATION_LIMIT = 9;

/** AdSense reklam birimleri; sayfa türleri raporda ayrı görünsün diye birimler ayrı. */
export const ADSENSE = {
  client: "ca-pub-6835841367939489",
  slots: {
    /** web_icerik: deprem ve haber detayı */
    detail: "1190832009",
    /** web_liste: il sayfaları */
    list: "7125684969",
  },
};
