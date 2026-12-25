import { redirect } from "next/navigation";
import { generateWeeklyReportLink } from "@/utils/helpers/urls";

// Bugünün tarihi derleme anında sabitlenmesin.
export const dynamic = "force-dynamic";

/** /depremler/hafta → bu haftanın özeti (API haftayı pazartesiye çevirir). */
export default function CurrentWeek() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  redirect(generateWeeklyReportLink(today));
}
