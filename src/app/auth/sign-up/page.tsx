import { AuthFormSkeleton } from "@/features/auth/components/auth-form-skeleton";
import { SignUpForm } from "@/features/auth/components/sign-up-form";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="page-gutters flex min-h-[80dvh] items-center justify-center py-8">
      <div className="w-full max-w-sm">
        <Suspense fallback={<AuthFormSkeleton mode="sign-up" />}>
          <SignUpForm />
        </Suspense>
      </div>
    </div>
  );
}
