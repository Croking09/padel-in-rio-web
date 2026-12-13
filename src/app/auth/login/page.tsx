import { LoginForm } from "@/features/auth/components/login-form";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="flex min-h-[80dvh] items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
