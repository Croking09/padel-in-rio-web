import { appRoutes } from "@/lib/app-routes";
import { Suspense } from "react";
import SectionNav from "@/shared/components/section-nav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Suspense>
        <SectionNav
          adminLinks={[{ href: appRoutes.ADMIN_MEMBERS, label: "Socios" }]}
          publicLinks={[]}
        />
      </Suspense>
      {children}
    </div>
  );
}
