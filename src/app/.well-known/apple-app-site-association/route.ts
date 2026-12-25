/**
 * iOS uygulamasının açabildiği adresler (Universal Links). Uygulamadaki src/routes/+native-intent.tsx ve
 * AndroidManifest.xml ile birlikte güncellenmeli. Android karşılığı (assetlinks.json) yeni sürüm yaygınlaşınca
 * eklenecek: eski Android sürümleri sitenin bütün bağlantılarını yakalayıp "bulunamadı" gösterir.
 */
const paths = ["/deprem/*", "/depremler/20*/*", "/haberler/20*/*", "/fay-hatti-haritasi", "/rehber", "/rehber/*"];

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    applinks: { details: [{ appIDs: ["824UP9KJCY.org.depremwiki.app"], components: paths.map((path) => ({ "/": path })) }] },
  });
}
