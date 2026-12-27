import { ReactNode } from "react";
import Link from "next/link";
import { IconType } from "react-icons";
import { RiArrowRightLine } from "react-icons/ri";

interface IActionLink {
  href: string;
  children: ReactNode;
  icon?: IconType;
  className?: string;
}

/** Çerçeveli düğme görünümlü bağlantı ("tümünü gör" ve kısa sayfa geçişleri); dokunma yüksekliği 44 px. */
export default function ActionLink({ href, children, icon: Icon, className = "" }: IActionLink) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-sm font-semibold text-gray-900 dark:text-white hover:border-primary hover:text-primary dark:hover:border-primary-400 dark:hover:text-primary-400 transition-colors ${className}`}
    >
      {Icon && <Icon className="text-lg text-primary dark:text-primary-400" aria-hidden="true" />}
      {children}
      {!Icon && <RiArrowRightLine className="text-lg text-primary dark:text-primary-400" aria-hidden="true" />}
    </Link>
  );
}
