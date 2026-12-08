import { Suspense } from "react";
import CookiePolicyContent from "@/features/documents/components/cookie-policy-content";
import CookiePolicySkeleton from "@/features/documents/components/cookie-policy-skeleton";

export default function Page() {
  return (
    <>
      <h1 className="text-4xl font-bold text-center pt-8 px-8">
        Política de Cookies
      </h1>
      <Suspense fallback={<CookiePolicySkeleton />}>
        <CookiePolicyContent />
      </Suspense>
    </>
  );
}
