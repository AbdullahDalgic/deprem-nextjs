import { cache } from "react";
import { notFound } from "next/navigation";
import PeriodReport, { periodMetadata } from "@/components/elements/report/PeriodReport";
import { fetchDetail } from "@/utils/api/fetchDetail";
import { IPeriodReport } from "@/utils/interfaces/reports";

interface IPage {
  params: Promise<{ year: string }>;
}

const getReport = cache(async (year: string) => {
  if (!/^\d{4}$/.test(year)) return null;
  return fetchDetail<IPeriodReport>(`/reports/yearly/${year}`, (data) => data?.type === "yearly");
});

export async function generateMetadata({ params }: IPage) {
  const report = await getReport((await params).year);
  return report ? periodMetadata(report) : notFound();
}

export default async function Page({ params }: IPage) {
  const report = await getReport((await params).year);
  return report ? <PeriodReport report={report} /> : notFound();
}
