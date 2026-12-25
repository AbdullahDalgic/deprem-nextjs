"use client";
import { useState } from "react";
import { SITE_URL } from "@/utils/constants";

interface IEmbedBuilder {
  provinces: { slug: string; name: string }[];
}

const field =
  "mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2";
const label = "block text-sm font-semibold text-gray-900 dark:text-white";

/** Gömme kodunu üretir ve önizler. */
export default function EmbedBuilder({ provinces }: IEmbedBuilder) {
  const [il, setIl] = useState("");
  const [adet, setAdet] = useState("5");
  const [tema, setTema] = useState("acik");
  const [copied, setCopied] = useState(false);

  const query = new URLSearchParams({ ...(il && { il }), adet, tema }).toString();
  const path = `/embed/son-depremler?${query}`;
  // Başlık + satırlar + alt bilgi
  const height = 85 + Number(adet) * 53;
  const title = il ? `${provinces.find((p) => p.slug === il)?.name} son depremler` : "Son depremler";
  const code = `<iframe src="${SITE_URL}${path.replace(/&/g, "&amp;")}" title="${title}" width="100%" height="${height}" style="border:0;max-width:480px" loading="lazy"></iframe>
<p><a href="${SITE_URL}">Deprem Wiki</a></p>`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Pano izni yoksa kod kutudan elle kopyalanabilir.
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <label className={label}>
          Bölge
          <select className={field} value={il} onChange={(e) => setIl(e.target.value)}>
            <option value="">Tüm Türkiye</option>
            {provinces.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Deprem sayısı
          <select className={field} value={adet} onChange={(e) => setAdet(e.target.value)}>
            {["3", "5", "10", "20"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Görünüm
          <select className={field} value={tema} onChange={(e) => setTema(e.target.value)}>
            <option value="acik">Açık</option>
            <option value="koyu">Koyu</option>
            <option value="sistem">Sistem (ziyaretçinin cihazına göre)</option>
          </select>
        </label>
        <label className={label}>
          Kod
          <textarea readOnly rows={6} value={code} onFocus={(e) => e.target.select()} className={`${field} font-mono text-xs`} />
        </label>
        <button type="button" onClick={copy} className="px-4 py-2 rounded-md bg-primary text-white font-semibold hover:bg-primary-700">
          {copied ? "Kopyalandı" : "Kodu kopyala"}
        </button>
      </div>
      <div>
        <p className={`${label} mb-2`}>Önizleme</p>
        <iframe key={path} src={path} title={title} width="100%" height={height} style={{ border: 0, maxWidth: 480 }} loading="lazy" />
      </div>
    </div>
  );
}
