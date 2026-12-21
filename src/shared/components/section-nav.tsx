import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { buttonVariants } from "@/shared/components/ui/button";
import { isAdmin } from "@/lib/auth/permissions";
import { authServerService } from "@/features/auth/service/auth-server-service";
import NavigationFeedback from "@/shared/components/navigation-feedback";

type SectionLink = { href: string; label: string };

function SectionLinks({ links }: { links: SectionLink[] }) {
  return links.map(({ href, label }) => (
    <li key={href}>
      <Link
        href={href}
        className={buttonVariants({ variant: "ghost", size: "xs" })}
      >
        {label}
        <NavigationFeedback />
      </Link>
    </li>
  ));
}

async function AdminSectionLinks({ links }: { links: SectionLink[] }) {
  const user = await authServerService.getCurrentUser();

  return isAdmin(user) ? <SectionLinks links={links} /> : null;
}

export default function SectionNav({
  adminLinks,
  publicLinks,
  children,
}: {
  adminLinks: SectionLink[];
  publicLinks: SectionLink[];
  children?: ReactNode;
}) {
  return (
    <nav className="p-2 bg-muted flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 has-[ul:empty]:hidden">
      <ul className="flex gap-2 overflow-x-scroll md:overflow-x-auto [&>li]:py-1">
        {adminLinks.length > 0 && (
          <Suspense fallback={null}>
            <AdminSectionLinks links={adminLinks} />
          </Suspense>
        )}
        <SectionLinks links={publicLinks} />
      </ul>

      {children}
    </nav>
  );
}
