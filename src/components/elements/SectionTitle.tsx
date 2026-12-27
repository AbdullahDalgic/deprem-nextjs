import ActionLink from "@/components/elements/nav/ActionLink";

interface ISectionTitle {
  title: string;
  link?: string;
  linkText?: string;
  /** Sayfanın ana başlığıysa "h1". */
  as?: "h1" | "h2";
}

export default function SectionTitle({ title, link, linkText, as: Heading = "h2" }: ISectionTitle) {
  return (
    <div className="section__title-wrap mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-1 w-12 bg-primary rounded-full"></div>
          <Heading className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            {title}
          </Heading>
        </div>
        {link && linkText && (
          <ActionLink href={link} className="self-start sm:self-auto">{linkText}</ActionLink>
        )}
      </div>
    </div>
  );
}
