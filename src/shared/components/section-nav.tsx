import { Suspense, type ReactNode } from "react";
import { SectionLinkItem } from "@/shared/components/section-link-item";
import { isAdmin } from "@/lib/auth/permissions";
import { authServerService } from "@/features/auth/service/auth-server-service";

type SectionLink = { href: string; label: string };

function SectionLinks({ links }: { links: SectionLink[] }) {
  return links.map(({ href, label }) => (
    <li key={href} className="shrink-0 last:pr-1">
      <SectionLinkItem href={href} label={label} />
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
    <nav
      aria-label="Secciones"
      className="page-gutters flex flex-col gap-1 bg-muted py-1 has-[ul:empty]:hidden sm:flex-row sm:items-center sm:justify-between"
    >
      <ul className="flex min-w-0 gap-1 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:thin]">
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
