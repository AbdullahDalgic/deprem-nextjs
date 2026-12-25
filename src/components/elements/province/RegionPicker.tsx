"use client";

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SearchSelect from "@/components/elements/SearchSelect";
import { API_URL } from "@/utils/constants";
import { districtLabel } from "@/utils/helpers/place";
import { generateDistrictLink, generateProvinceLink } from "@/utils/helpers/urls";
import { IDistrictListItem } from "@/utils/interfaces/provinces";

type TDistrict = Pick<IDistrictListItem, "slug" | "name" | "count">;

interface IRegionPicker {
  provinces: { slug: string; name: string }[];
  /** Sayfa bir il ya da ilçeye aitse seçili gelir. */
  province?: string;
  district?: string;
  /** Seçili ilin ilçeleri; il değişince tarayıcıdan çekilir. */
  districts?: TDistrict[];
}

const byName = (list: TDistrict[]) => [...list].sort((a, b) => a.name.localeCompare(b.name, "tr"));

/** İl ve ilçe seçip o bölgenin son depremlerine gider. */
export default function RegionPicker({ provinces, province = "", district = "", districts = [] }: IRegionPicker) {
  const router = useRouter();
  const [il, setIl] = useState(province);
  const [ilce, setIlce] = useState(district);
  const [options, setOptions] = useState(() => byName(districts));
  const [state, setState] = useState<"ready" | "loading" | "error">("ready");
  // Hızlı il değişiminde geç gelen eski yanıt yeni ilin listesini ezmesin.
  const latest = useRef(province);

  const changeProvince = async (slug: string) => {
    latest.current = slug;
    setIl(slug);
    setIlce("");
    setOptions([]);
    if (!slug) return setState("ready");

    setState("loading");
    let list: TDistrict[] | null = null;
    try {
      const response = await fetch(`${API_URL}/api/provinces/${slug}/districts?all=1`);
      const data = response.ok ? await response.json() : null;
      if (Array.isArray(data)) list = data;
    } catch {
      // İlçeler alınamazsa il yine seçilebilir.
    }
    if (latest.current !== slug) return;
    setOptions(byName(list ?? []));
    setState(list ? "ready" : "error");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (il) router.push(ilce ? generateDistrictLink(il, ilce) : generateProvinceLink(il));
  };

  const provinceOptions = provinces.map((p) => ({ value: p.slug, label: p.name }));
  const placeholder = !il
    ? "Önce il seçin"
    : state === "loading"
      ? "Yükleniyor…"
      : state === "error"
        ? "İlçeler alınamadı"
        : options.length
          ? "Tüm ilçeler"
          : "Kaydı olan ilçe yok";

  return (
    <form
      onSubmit={submit}
      aria-label="İl ve ilçeye göre depremler"
      className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4"
    >
      <div className="grid grid-cols-2 sm:grid-cols-[1fr_1fr_auto] items-end gap-3">
        <SearchSelect
          label="İl"
          value={il}
          options={provinceOptions}
          onChange={changeProvince}
          placeholder="İl arayın"
        />
        <SearchSelect
          label="İlçe"
          value={ilce}
          options={options.map((d) => ({ value: d.slug, label: districtLabel(d), note: d.count.toLocaleString("tr-TR") }))}
          onChange={setIlce}
          placeholder={placeholder}
          emptyLabel="Tüm ilçeler"
          disabled={!options.length}
        />
        <button
          type="submit"
          disabled={!il}
          className="col-span-2 sm:col-span-1 h-11 px-6 rounded-md bg-primary text-white font-semibold hover:bg-primary-700 disabled:opacity-50"
        >
          Göster
        </button>
      </div>
      {options.length > 0 && (
        <p className="mt-2 !mb-0 text-xs text-gray-600 dark:text-gray-400">
          İlçenin yanındaki sayı kayıtlı deprem sayısıdır. Deprem kaydı olmayan ilçeler listede yer almaz.
        </p>
      )}
    </form>
  );
}
