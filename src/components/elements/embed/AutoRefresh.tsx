"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Gömülü kutuyu beş dakikada bir yeniler; sekme arka plandayken istek atmaz. */
export default function AutoRefresh() {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) router.refresh();
    }, 5 * 60 * 1000);
    return () => clearInterval(timer);
  }, [router]);
  return null;
}
