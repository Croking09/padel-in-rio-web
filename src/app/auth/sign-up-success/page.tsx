import type { ReactElement } from "react";
import VerificationForm from "@/features/auth/components/verification-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";

export default function Page(): ReactElement {
  return (
    <div className="page-gutters flex w-full min-h-[80dvh] items-center justify-center py-8">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="type-section-title">
                ¡Gracias por registrarte!
              </CardTitle>
              <CardDescription>¡Casi has terminado!</CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
              <VerificationForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
