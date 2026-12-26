import { Suspense } from "react";
import CookiePolicyContent from "@/features/documents/components/cookie-policy-content";
import CookiePolicySkeleton from "@/features/documents/components/cookie-policy-skeleton";

export default function Page() {
  return (
    <div className="page-gutters">
      <h1 className="type-page-title text-center pt-8">Política de Cookies</h1>
      <Suspense fallback={<CookiePolicySkeleton />}>
        <CookiePolicyContent />
      </Suspense>
    </div>
  );
}
