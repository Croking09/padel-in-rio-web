import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function Page() {
  return (
    <div className="flex w-full min-h-[80dvh] items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
