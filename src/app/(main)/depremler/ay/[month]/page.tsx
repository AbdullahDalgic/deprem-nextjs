import { cache } from "react";
import { notFound } from "next/navigation";
import PeriodReport, { periodMetadata } from "@/components/elements/report/PeriodReport";
import { fetchDetail } from "@/utils/api/fetchDetail";
import { IPeriodReport } from "@/utils/interfaces/reports";

interface IPage {
  params: Promise<{ month: string }>;
}

const getReport = cache(async (month: string) => {
  if (!/^\d{4}-\d{2}$/.test(month)) return null;
  return fetchDetail<IPeriodReport>(`/reports/monthly/${month}`, (data) => data?.type === "monthly");
});

export async function generateMetadata({ params }: IPage) {
  const report = await getReport((await params).month);
  return report ? periodMetadata(report) : notFound();
}

export default async function Page({ params }: IPage) {
  const report = await getReport((await params).month);
  return report ? <PeriodReport report={report} /> : notFound();
}
