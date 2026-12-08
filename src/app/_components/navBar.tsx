import { appRoutes } from "@/lib/app-routes";
import Link from "next/link";
import NavigationFeedback from "@/shared/components/navigation-feedback";

const links = [
  { href: appRoutes.TOURNAMENTS, label: "TORNEOS" },
  { href: appRoutes.LEAGUE_LADDER, label: "LIGA" },
  { href: appRoutes.ASSOCIATION, label: "ASOCIACION" },
  { href: appRoutes.TEAM, label: "EQUIPO" },
];

export default function NavBar({ className }: { className?: string }) {
  return (
    <nav className={`hidden lg:block ${className}`}>
      <ul className="flex gap-8 font-bold text-xl items-center [&_a]:inline-block [&_a]:transition-all [&_a]:duration-300 [&_a]:hover:-translate-y-1 [&_a]:hover:text-primary">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link className="relative" href={href}>
              {label}
              <NavigationFeedback className="absolute -right-2.5 top-1/2 -translate-y-1/2" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
