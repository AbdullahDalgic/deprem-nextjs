import {
  RiBarChartBoxLine,
  RiCalendarEventLine,
  RiFileChartLine,
  RiFirstAidKitLine,
  RiListUnordered,
  RiMapPinLine,
  RiNewspaperLine,
  RiPulseLine,
  RiRoadMapLine,
  RiShieldCheckLine,
} from "react-icons/ri";
import { INavCard } from "./NavCards";

/** Birden çok yerde önerilen sayfalar: ad, açıklama ve ikon her yerde aynı olsun. */
export const PAGES = {
  today: { href: "/depremler/bugun", title: "Bugün deprem oldu mu?", text: "Bugünün tüm depremleri", icon: RiCalendarEventLine },
  list: { href: "/depremler", title: "Son depremler", text: "Kaydedilen son 100 deprem", icon: RiListUnordered },
  week: { href: "/depremler/hafta", title: "Haftalık özet", text: "Gün gün deprem sayıları", icon: RiBarChartBoxLine },
  month: { href: "/depremler/ay", title: "Aylık rapor", text: "İllere göre sayılar ve en büyükler", icon: RiFileChartLine },
  provinces: { href: "/depremler/il", title: "İllere göre depremler", text: "81 ilin haritası ve son depremleri", icon: RiMapPinLine },
  faults: { href: "/fay-hatti-haritasi", title: "Türkiye fay hattı haritası", text: "Başlıca faylar ve son depremler", icon: RiRoadMapLine },
  news: { href: "/haberler", title: "Deprem haberleri", text: "Son depremlerin haberleri", icon: RiNewspaperLine },
  guide: { href: "/rehber", title: "Deprem rehberi", text: "Çanta, deprem anı ve sonrası", icon: RiFirstAidKitLine },
  during: { href: "/rehber/deprem-aninda-ne-yapilmali", title: "Deprem anında ne yapılmalı?", text: "Evde, dışarıda ve araçta", icon: RiShieldCheckLine },
  kit: { href: "/rehber/deprem-cantasi", title: "Deprem çantasında neler olmalı?", text: "İlk 72 saat için kontrol listesi", icon: RiFirstAidKitLine },
  magnitude: { href: "/rehber/buyukluk-ve-siddet-farki", title: "Büyüklük ve şiddet farkı", text: "Aynı deprem neden farklı hissedilir?", icon: RiPulseLine },
} satisfies Record<string, INavCard>;
