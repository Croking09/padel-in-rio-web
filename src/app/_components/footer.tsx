import { appRoutes } from "@/lib/app-routes";
import Socials from "./socials";
import { Logo } from "@/shared/components/icons";
import { Separator } from "@/shared/components/ui/separator";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="page-gutters grid grid-cols-1 items-center gap-6 border-t bg-secondary pt-8 pb-(--navigation-clearance) text-center md:grid-cols-[1fr_auto_1fr] lg:pb-[calc(2rem+env(safe-area-inset-bottom,0px))]">
      <Logo aria-hidden="true" className="mx-auto h-28 w-auto lg:h-32" />

      <Separator className="md:hidden" />

      <Socials className="justify-self-center" />

      <Separator className="md:hidden" />

      <Link
        href={appRoutes.COOKIE_POLICY}
        className="action-feedback inline-flex min-h-comfortable items-center justify-self-center rounded-md px-2 text-sm text-muted-foreground hover:underline"
      >
        Política de cookies
      </Link>
    </footer>
  );
}
