import { appRoutes } from "@/lib/app-routes";
import Link from "next/link";

export default function NavBar({ className }: { className?: string }) {
  return (
    <nav className={`hidden lg:block ${className}`}>
      <ul className="flex gap-8 font-bold text-xl items-center [&_a]:inline-block [&_a]:transition-all [&_a]:duration-300 [&_a]:hover:-translate-y-1 [&_a]:hover:text-primary">
        <li>
          <Link href={appRoutes.TOURNAMENTS}>TORNEOS</Link>
        </li>
        <li>
          <Link href={appRoutes.LEAGUE_LADDER}>LIGA</Link>
        </li>
        <li>
          <Link href={appRoutes.ASSOCIATION}>ASOCIACION</Link>
        </li>
        <li>
          <Link href={appRoutes.TEAM}>EQUIPO</Link>
        </li>
      </ul>
    </nav>
  );
}
