import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  expiredRecovery,
  getAuthErrors,
  validatePasswords,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";

const cookieName = "password-recovery";
const lifetimeSeconds = 600;

type Client = Awaited<ReturnType<typeof createSupabaseServerClient>>;

function getSecret(): string {
  const secret: string | undefined = process.env.AUTH_RECOVERY_SECRET;
  if (!secret || secret.length < 32)
    throw new Error("Missing AUTH_RECOVERY_SECRET");

  return secret;
}

// A login in another tab must not authorize a pending password form.
function signRecovery(
  userId: string,
  sessionId: string,
  expiry: string,
): string {
  return createHmac("sha256", getSecret())
    .update(JSON.stringify([userId, sessionId, expiry]))
    .digest("base64url");
}

export async function verifyRecovery(
  email: string,
  token: string,
): Promise<AuthErrors | null> {
  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof token !== "string" ||
    !/^\d{6}$/.test(token)
  )
    return { root: "Introduce el correo y el código de seis cifras." };

  getSecret();
  const client: Client = await createSupabaseServerClient();
  const { data, error } = await client.auth.verifyOtp({
    email: email.trim(),
    token,
    type: "recovery",
  });
  if (error) return getAuthErrors(error);
  if (!data.session) return expiredRecovery;

  const result = await client.auth.getClaims(data.session.access_token);
  const claims = result.data?.claims;
  if (!claims?.session_id || claims.sub !== data.session.user.id)
    return expiredRecovery;

  const expiry: string = String(Date.now() + lifetimeSeconds * 1000);
  const proof: string = signRecovery(claims.sub, claims.session_id, expiry);
  (await cookies()).set(cookieName, expiry + "." + proof, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: lifetimeSeconds,
  });

  return null;
}

export async function getRecoverySession(
  client: Client,
): Promise<string | null> {
  const cookie: string | undefined = (await cookies()).get(cookieName)?.value;
  if (!cookie) return null;

  const [expiry, proof] = cookie.split(".");
  if (
    !proof ||
    !Number.isSafeInteger(Number(expiry)) ||
    Number(expiry) <= Date.now()
  )
    return null;

  const { data } = await client.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.session_id) return null;

  const expected: Buffer = Buffer.from(
    signRecovery(claims.sub, claims.session_id, expiry),
  );
  const actual: Buffer = Buffer.from(proof);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual))
    return null;

  const {
    data: { user },
  } = await client.auth.getUser();

  return user?.id === claims.sub ? claims.session_id : null;
}

export async function changeRecoveredPassword(
  sessionId: string,
  password: string,
  repeatPassword: string,
): Promise<AuthErrors | null> {
  const invalid: AuthErrors | null = validatePasswords(
    password,
    repeatPassword,
  );
  if (invalid) return invalid;

  const client: Client = await createSupabaseServerClient();
  if (
    typeof sessionId !== "string" ||
    !sessionId ||
    (await getRecoverySession(client)) !== sessionId
  )
    return expiredRecovery;

  const { error } = await client.auth.updateUser({ password });
  if (error) return getAuthErrors(error);

  (await cookies()).delete(cookieName);

  return null;
}
