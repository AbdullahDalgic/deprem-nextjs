import Link from "next/link";
import { IconType } from "react-icons";

export interface INavCard {
  href: string;
  title: string;
  text: string;
  icon: IconType;
}

/** Dört kart telefonda ikişerli, iki-üç kart alt alta dizilir; geniş ekranda hepsi tek sıra. */
const GRID: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
};

/** Farklı sayfalara yönlendiren 2-4 kart. */
export default function NavCards({ items, label }: { items: INavCard[]; label: string }) {
  const stacked = items.length >= 4;

  return (
    <nav aria-label={label}>
      <ul className={`grid gap-3 ${GRID[items.length] ?? GRID[4]}`}>
        {items.map(({ href, title, text, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              className={`group flex h-full ${stacked ? "flex-col sm:flex-row gap-2 sm:gap-3" : "gap-3"} rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 md:p-4 hover:border-primary dark:hover:border-primary-400 transition-colors`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary-400/15 text-primary dark:text-primary-400">
                <Icon className="text-xl" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary-400 transition-colors">
                  {title}
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-gray-600 dark:text-gray-400">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
