import { Metadata } from "next";
import { API_URL, PUBLISHER, SITE_URL } from "../constants";
import { absoluteUrl, generateAssetsUrl } from "./urls";

interface ISeo {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  meta_description?: string;
  image?: string;
  url?: string;
  robots?: boolean;
  created_at?: string;
  updated_at?: string;
  preload?: string[];
  type?: "website" | "article";
}

const SUFFIX = "Deprem Wiki";

export default async function SeoData(data: ISeo) {
  if (!data?.title) {
    data.title =
      "Deprem Wiki - Türkiye ve Dünya'da meydana gelen son depremler";
  } else if (!data.title.includes(SUFFIX)) {
    // Bazı sayfalar başlığa "- Deprem Wiki"yi zaten koyuyor; iki kez eklenmesin.
    data.title = `${data.title} - ${SUFFIX}`;
  }

  const {
    title,
    description = "Türkiye'deki son depremler ve deprem haberleri",
    image = generateAssetsUrl(`/assets/img/logo/og-default.png`),
    author = PUBLISHER,
    url = SITE_URL,
    robots = true,
    preload = [],
    type = "website",
  } = data;

  const canonical = absoluteUrl(url);

  const preloadUrls = ["https://fonts.gstatic.com/", API_URL, ...preload];

  const metaData: Metadata = {
    title: title,
    description: description,
    authors: {
      name: author,
    },
    category: "news",
    classification: "news",
    applicationName: "Deprem Wiki",
    creator: author,
    alternates: {
      canonical: {
        title: title,
        url: canonical,
      },
      types: {
        "application/rss+xml": [
          {
            title: "Deprem Wiki Haberler",
            url: `${API_URL}/feeds/news`,
          },
          {
            title: "Deprem Wiki Depremler",
            url: `${API_URL}/feeds/earthquakes`,
          },
        ],
      },
    },
    other: {
      preload: preloadUrls,
      "dns-prefetch": preloadUrls,
      preconnect: preloadUrls,
    },
    robots: robots
      ? "index, follow, max-image-preview:large"
      : "noindex, nofollow",
    openGraph: {
      title: title,
      description: description,
      images: image,
      type: type,
      url: canonical,
      siteName: SUFFIX,
      locale: "tr_TR",
    },
    twitter: {
      card: "summary_large_image",
      site: "@depremwiki",
      creator: "@depremwiki",
      title: title,
      description: description,
      images: image,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
    verification: {
      other: {
        "fediverse:creator": "@depremwiki@sosyal.teknofest.app",
      },
    },
  };
  return metaData;
}
