import Link from "next/link";
import { IconType } from "react-icons";
import { RiArrowRightSLine } from "react-icons/ri";

export interface ILinkRow {
  href: string;
  title: string;
  icon: IconType;
}

interface ILinkRows {
  /** Boş (koşulu sağlanmayan) ve aynı adrese giden satırlar atlanır. */
  items: (ILinkRow | false | null | undefined)[];
  label?: string;
  className?: string;
}

/** Yan sütunda ya da sayfa sonunda ilgili sayfalar: tek çerçevede, satırın tamamı tıklanır. */
export default function LinkRows({ items, label = "İlgili sayfalar", className = "" }: ILinkRows) {
  const rows = items.filter((row): row is ILinkRow => !!row);
  const unique = rows.filter((row, i) => rows.findIndex((r) => r.href === row.href) === i);
  if (!unique.length) return null;

  return (
    <nav aria-label={label} className={className}>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        {unique.map(({ href, title, icon: Icon }) => (
          <li key={href} className="group first:rounded-t-lg last:rounded-b-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Link href={href} prefetch={false} className="flex min-h-12 items-center gap-3 rounded-lg px-4 py-3 text-left">
              <Icon className="shrink-0 text-xl text-primary dark:text-primary-400" aria-hidden="true" />
              <span className="min-w-0 flex-1 text-sm md:text-base font-semibold leading-snug text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary-400 transition-colors">
                {title}
              </span>
              <RiArrowRightSLine className="shrink-0 text-xl text-gray-500 dark:text-gray-400" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
