"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Site içi bir bağlantıya tıklanınca üstte ince bir çizgi gösterir.
 * loading.tsx yerine kullanılır: o, sayfanın önce boş gönderilmesine (kayma, geç açılış) ve
 * bulunamayan sayfanın 404 yerine 200 dönmesine yol açıyordu.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const [pending, setPending] = useState(false);

  useEffect(() => setPending(false), [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link || link.target === "_blank" || link.origin !== location.origin) return;
      if (link.pathname !== location.pathname) setPending(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Gezinme yarıda kalırsa çizgi asılı kalmasın.
  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(false), 10000);
    return () => clearTimeout(timer);
  }, [pending]);

  return pending ? (
    <div aria-hidden="true" className="fixed top-0 inset-x-0 h-1 bg-primary animate-pulse z-[9999]" />
  ) : null;
}
