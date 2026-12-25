"use client";

import { KeyboardEvent, useId, useRef, useState } from "react";

export interface ISearchOption {
  value: string;
  label: string;
  /** Sağda soluk yazılan ek bilgi (ör. deprem sayısı). */
  note?: string;
}

interface ISearchSelect {
  label: string;
  value: string;
  options: ISearchOption[];
  onChange: (value: string) => void;
  /** Seçim yokken görünen metin. */
  placeholder: string;
  /** Verilirse listenin başında "hepsi" anlamına gelen boş seçenek olur. */
  emptyLabel?: string;
  disabled?: boolean;
}

/** Büyük/küçük harf ve Türkçe harf farkı aramayı etkilemesin: "Şişli", "SISLI" → "sisli". */
const plain = (text: string) =>
  text.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").trim();

/** "sisli" ile Şişli, "istanbul" ile İstanbul bulunsun; adın başı tutanlar önce gelsin. */
const search = (options: ISearchOption[], query: string) => {
  const key = plain(query);
  if (!key) return options;
  const found = options.map((o) => ({ o, at: plain(o.label).indexOf(key) })).filter((x) => x.at >= 0);
  return [...found.filter((x) => x.at === 0), ...found.filter((x) => x.at > 0)].map((x) => x.o);
};

/** Yazarak aranan seçim kutusu (ARIA combobox): ok tuşları, Enter ve Esc çalışır. */
export default function SearchSelect({ label, value, options, onChange, placeholder, emptyLabel, disabled }: ISearchSelect) {
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  // null: kullanıcı henüz yazmadı, kutuda seçili ad durur ve listenin tamamı görünür.
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  const selected = options.find((o) => o.value === value);
  const all = emptyLabel ? [{ value: "", label: emptyLabel }, ...options] : options;
  const shown = query ? search(options, query) : all;

  const scrollTo = (index: number) =>
    requestAnimationFrame(() => listRef.current?.children[index]?.scrollIntoView({ block: "nearest" }));

  const show = () => {
    if (open || disabled) return;
    const index = Math.max(0, all.findIndex((o) => o.value === value));
    setOpen(true);
    setQuery(null);
    setActive(index);
    scrollTo(index);
  };

  const close = () => {
    setOpen(false);
    setQuery(null);
  };

  const pick = (option?: ISearchOption) => {
    if (option && option.value !== value) onChange(option.value);
    close();
  };

  const move = (step: number) => {
    if (!open) return show();
    if (!shown.length) return;
    const index = (active + step + shown.length) % shown.length;
    setActive(index);
    scrollTo(index);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter" && open) {
      e.preventDefault(); // Liste açıkken Enter seçer, kapalıyken formu gönderir.
      if (shown.length) pick(shown[active]);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      close();
    }
  };

  // Tam ad yazılıp listeden seçilmeden çıkılırsa da seçilsin; yarım yazı eski seçime döner.
  const onBlur = () => {
    const key = query ? plain(query) : "";
    pick(key ? options.find((o) => plain(o.label) === key) : undefined);
  };

  return (
    <div className="relative min-w-0">
      <label htmlFor={id} className="block text-sm font-semibold text-gray-900 dark:text-white">
        {label}
      </label>
      <div className="relative mt-1">
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-liste`}
          aria-autocomplete="list"
          aria-activedescendant={open && shown.length ? `${id}-${active}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          disabled={disabled}
          value={query ?? selected?.label ?? ""}
          placeholder={placeholder}
          onFocus={(e) => {
            e.target.select();
            show();
          }}
          onClick={show}
          onChange={(e) => {
            setOpen(true);
            setQuery(e.target.value);
            setActive(0);
            scrollTo(0);
          }}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
          className="block w-full h-11 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-base text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 pl-3 pr-9 truncate focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60"
        />
        <i
          className="fas fa-angle-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400"
          aria-hidden="true"
        />
      </div>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-liste`}
          role="listbox"
          aria-label={label}
          // Listeye basınca (kaydırma çubuğu dahil) kutu odağını kaybedip kapanmasın.
          onMouseDown={(e) => e.preventDefault()}
          className="absolute z-30 mt-1 w-full max-h-64 overflow-y-auto overscroll-contain rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg py-1"
        >
          {shown.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o.value === value}
              onMouseMove={() => i !== active && setActive(i)}
              onClick={() => pick(o)}
              className={`flex items-center justify-between gap-2 px-3 py-2 cursor-pointer text-gray-900 dark:text-gray-100 ${
                i === active ? "bg-gray-100 dark:bg-gray-700" : ""
              } ${o.value === value ? "font-semibold" : ""}`}
            >
              <span className="truncate">{o.label}</span>
              {o.note && <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{o.note}</span>}
            </li>
          ))}
          {!shown.length && (
            <li role="option" aria-selected={false} aria-disabled="true" className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400">
              Sonuç yok
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
