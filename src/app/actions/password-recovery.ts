"use server";

import {
  changeRecoveredPassword,
  verifyRecovery,
} from "@/features/auth/service/password-recovery";
import {
  getAuthErrors,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";

export async function verifyRecoveryCode(
  email: string,
  code: string,
): Promise<AuthErrors | null> {
  try {
    return await verifyRecovery(email, code);
  } catch (error) {
    return getAuthErrors(error);
  }
}

export async function updateRecoveredPassword(
  sessionId: string,
  password: string,
  repeatPassword: string,
): Promise<AuthErrors | null> {
  try {
    return await changeRecoveredPassword(sessionId, password, repeatPassword);
  } catch (error) {
    return getAuthErrors(error);
  }
}
