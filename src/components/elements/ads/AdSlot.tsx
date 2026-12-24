"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { ADSENSE } from "@/utils/constants";

interface Props {
  placement: keyof typeof ADSENSE.slots;
  className?: string;
}

/** Bu sürede yanıt gelmezse (reklam engelleyici, onaysız site) boş alan kapatılır. */
const RESPONSE_TIMEOUT_MS = 10 * 1000;

type Status = "waiting" | "requested" | "unfilled";

/**
 * Elle yerleştirilen AdSense alanı.
 * - Alan ekrana yaklaşınca istenir; görülmeyecek reklam için istek harcanmaz.
 * - Yükseklik baştan ayrılır ki reklam gelince içerik kaymasın; reklam dolmazsa alan kapanır.
 */
const AdSlotUnit = ({ placement, className = "" }: Props) => {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const insRef = React.useRef<HTMLModElement>(null);
  const [status, setStatus] = React.useState<Status>("waiting");

  React.useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setStatus("requested");
      },
      { rootMargin: "400px" }
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const ins = insRef.current;
    if (status !== "requested" || !ins) return;

    const observer = new MutationObserver(() => {
      if (ins.dataset.adStatus === "unfilled") setStatus("unfilled");
    });
    observer.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });

    // StrictMode effect'i iki kez çalıştırır; aynı alana ikinci istek AdSense'te hata verir.
    if (!ins.dataset.requested) {
      ins.dataset.requested = "1";
      try {
        const w = window as unknown as { adsbygoogle?: unknown[] };
        (w.adsbygoogle = w.adsbygoogle || []).push({});
      } catch (error) {
        console.warn("Reklam istenemedi", error);
      }
    }

    const timer = setTimeout(() => {
      if (!ins.dataset.adStatus) setStatus("unfilled");
    }, RESPONSE_TIMEOUT_MS);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [status]);

  if (status === "unfilled") return null;

  return (
    <div ref={boxRef} className={className}>
      <span className="block mb-1 text-center text-xs text-gray-500 dark:text-gray-400">
        Reklam
      </span>
      <div className="min-h-[280px]">
        {status === "requested" && (
          <ins
            ref={insRef}
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client={ADSENSE.client}
            data-ad-slot={ADSENSE.slots[placement]}
            data-ad-format="auto"
            data-full-width-responsive="true"
            // Geliştirmede gerçek gösterim sayılmasın.
            data-adtest={process.env.NODE_ENV === "production" ? undefined : "on"}
          />
        )}
      </div>
    </div>
  );
};

/** Site içi gezinmede her sayfa kendi reklamını istesin diye sayfa yolu anahtar olarak verilir. */
const AdSlot = (props: Props) => <AdSlotUnit key={usePathname()} {...props} />;

export default AdSlot;
