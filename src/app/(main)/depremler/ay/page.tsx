import { redirect } from "next/navigation";
import { generateMonthlyReportLink } from "@/utils/helpers/urls";

// Bugünün tarihi derleme anında sabitlenmesin.
export const dynamic = "force-dynamic";

/** /depremler/ay → Bu ayın raporu. */
export default function Current() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  redirect(generateMonthlyReportLink(today.slice(0, 7)));
}
