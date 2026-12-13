"use client";

import { appRoutes } from "@/lib/app-routes";
import { useRouter } from "next/navigation";
import { useState, useEffect, type ReactElement } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui/input-otp";

import { Button } from "@/shared/components/ui/button";

export default function VerificationForm(): ReactElement {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!cooldown) return;

    const timer = setInterval(() => {
      setCooldown((c) => c - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  const verify = async () => {
    const email = sessionStorage.getItem("pendingEmail");
    if (!email) return;

    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: "email",
    });

    setLoading(false);

    if (error) {
      setError("Código inválido o expirado");
      return;
    }

    router.replace(appRoutes.HOME);
  };

  const resend = async () => {
    const email = sessionStorage.getItem("pendingEmail");
    if (!email || cooldown > 0) return;

    await supabase.auth.signInWithOtp({ email });

    setCooldown(30);
  };

  return (
    <>
      <p className="text-sm">
        Introduce el código que hemos enviado a tu correo:
      </p>

      <InputOTP
        value={code}
        onChange={(value) => {
          setCode(value);
        }}
        maxLength={6}
      >
        <InputOTPGroup className="mx-auto">
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>

      {error && <p className="text-sm text-error">{error}</p>}

      <Button
        onClick={verify}
        disabled={loading || code.length < 6}
        className="w-fit mx-auto"
      >
        Verificar
      </Button>

      <Button
        variant="link"
        onClick={resend}
        className="text-sm underline text-foreground"
      >
        {cooldown > 0 ? `Reenviar en ${cooldown}s` : "Reenviar código"}
      </Button>
    </>
  );
}
