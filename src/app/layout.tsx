import { Roboto } from "next/font/google";
import Layout from "@/components/theme/Layout";
import Hydration from "@/components/Hydration";
import Providers from "@/components/Providers";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

import "./globals.css";
import "../../public/assets/css/fontawesome-all.min.css";
import "../../public/assets/css/main.css";
import "react-medium-image-zoom/dist/styles.css";
import "dayjs/locale/tr";
import type { Metadata } from "next";
import { SITE_URL } from "@/utils/constants";

// Göreli metadata URL'leri (og:image vb.) bu adrese göre çözülür.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

const roboto = Roboto({
  weight: ["400", "500", "700"],
  // latin-ext: ğ, ş, ı, İ
  subsets: ["latin", "latin-ext"],
  variable: "--font-roboto",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  dayjs.locale("tr");
  dayjs.extend(utc);
  dayjs.extend(timezone);
  dayjs.tz.setDefault("Europe/Istanbul");
  process.env.TZ = "Europe/Istanbul";

  return (
    <html lang="tr" className={roboto.variable} suppressHydrationWarning>
      <body className={roboto.className}>
        <link
          rel="search"
          type="application/opensearchdescription+xml"
          title="Deprem Wiki Arama"
          href="/opensearch.xml"
        />

        <Providers>
          {children}
        </Providers>
        <Hydration />
      </body>
    </html>
  );
}
