import Layout from "@/components/theme/Layout";
import API from "@/utils/api/apiConfig";
import { IProvinceListItem } from "@/utils/interfaces/provinces";
import { IFooterProvince } from "@/components/theme/Footer/Footer3";

/** Alt bilgideki "Hareketli iller": son 30 günde en çok deprem olan iller, 15 dakikada bir yenilenir. */
async function getFooterProvinces(): Promise<IFooterProvince[]> {
  try {
    const { data } = await API.get("/provinces", { next: { revalidate: 900 } });
    if (!Array.isArray(data)) return [];
    return (data as IProvinceListItem[])
      .filter((p) => p.count_30d > 0)
      .sort((a, b) => b.count_30d - a.count_30d)
      .slice(0, 7)
      .map((p) => ({ slug: p.slug, name: p.name }));
  } catch {
    return []; // API'ye ulaşılamazsa yalnızca "Tüm iller" bağlantısı kalır
  }
}

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const footerProvinces = await getFooterProvinces();

  return (
    <Layout footerClass="black-bg" logoWhite={true} footerProvinces={footerProvinces}>
      {children}
    </Layout>
  );
}
