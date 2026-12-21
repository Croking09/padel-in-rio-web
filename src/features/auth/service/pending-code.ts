export type CodePurpose = "signup" | "recovery";

export const cooldownSeconds = 60;
const pendingLifetimeMs = 60 * 60 * 1000;

export type PendingCode = { email: string; sentAt: number };

function getKey(purpose: CodePurpose): string {
  return "auth-code-" + purpose;
}

export function savePendingCode(purpose: CodePurpose, email: string): void {
  sessionStorage.setItem(
    getKey(purpose),
    JSON.stringify({ email, sentAt: Date.now() }),
  );
}

export function clearPendingCode(purpose: CodePurpose): void {
  sessionStorage.removeItem(getKey(purpose));
}

export function readPendingCode(purpose: CodePurpose): PendingCode | null {
  try {
    const value: unknown = JSON.parse(
      sessionStorage.getItem(getKey(purpose)) ?? "null",
    );
    if (
      value &&
      typeof value === "object" &&
      "email" in value &&
      typeof value.email === "string" &&
      value.email &&
      "sentAt" in value &&
      typeof value.sentAt === "number" &&
      value.sentAt <= Date.now() &&
      Date.now() - value.sentAt < pendingLifetimeMs
    )
      return { email: value.email, sentAt: value.sentAt };
    if (value !== null) clearPendingCode(purpose);
  } catch {
    return null;
  }

  return null;
}
