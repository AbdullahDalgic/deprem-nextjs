import { redirect } from "next/navigation";
import { generateYearlyReportLink } from "@/utils/helpers/urls";

// Bugünün tarihi derleme anında sabitlenmesin.
export const dynamic = "force-dynamic";

/** /depremler/yil → Bu yılın raporu. */
export default function Current() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  redirect(generateYearlyReportLink(today.slice(0, 4)));
}
