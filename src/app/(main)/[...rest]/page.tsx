import { notFound } from "next/navigation";
import SeoData from "@/utils/helpers/seo";

/** Başlık burada da verilmeli; yoksa sayfa yüklendikten sonra sekme başlığı boşalıyor. */
export const generateMetadata = () =>
  SeoData({ title: "404 Sayfa Bulunamadı", description: "Aradığınız sayfa bulunamadı.", robots: false });

/** Hiçbir sayfayla eşleşmeyen adresler: Next.js'in İngilizce 404'ü yerine sitenin 404 sayfası gösterilir. */
export default function UnknownPage() {
  notFound();
}
