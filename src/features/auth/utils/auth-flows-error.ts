import {
  isAuthError,
  isAuthRetryableFetchError,
  isAuthSessionMissingError,
} from "@supabase/supabase-js";

export type AuthErrors = {
  root?: string;
  email?: string;
  password?: string;
  repeatPassword?: string;
  unconfirmed?: boolean;
  expired?: boolean;
};

export const expiredRecovery: AuthErrors = {
  expired: true,
  root: "La sesión de recuperación ha caducado o ha cambiado. Solicita otro código.",
};
export const connectionError: AuthErrors = {
  root: "No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.",
};

export const minimumPasswordLength = 6;

export function validatePasswords(
  password: string,
  repeatPassword: string,
): AuthErrors | null {
  if (typeof password !== "string" || password.length < minimumPasswordLength)
    return {
      password: `La contraseña debe tener al menos ${minimumPasswordLength} caracteres.`,
    };
  if (password !== repeatPassword)
    return { repeatPassword: "Las contraseñas no coinciden." };

  return null;
}

export function getAuthErrors(error: unknown): AuthErrors {
  if (
    isAuthRetryableFetchError(error) ||
    (error instanceof TypeError &&
      /fetch|network|load failed/i.test(error.message))
  )
    return connectionError;
  if (isAuthSessionMissingError(error)) return expiredRecovery;

  const code: string | undefined = isAuthError(error) ? error.code : undefined;

  switch (code) {
    case "invalid_credentials":
      return { root: "Correo o contraseña incorrectos." };
    case "email_not_confirmed":
      return {
        email: "Confirma tu correo para iniciar sesión.",
        unconfirmed: true,
      };
    case "user_banned":
      return { root: "Esta cuenta está suspendida. Contacta con soporte." };
    case "user_already_exists":
    case "email_exists":
      return {
        email: "Este correo ya está registrado. Intenta iniciar sesión.",
      };
    case "email_address_invalid":
      return { email: "Introduce un correo válido." };
    case "weak_password":
      return {
        password:
          "Elige una contraseña más segura, con más caracteres y una combinación de letras, números y símbolos.",
      };
    case "same_password":
      return {
        password: "La contraseña nueva debe ser distinta de la actual.",
      };
    case "otp_expired":
      return { root: "El código no es válido o ha caducado. Solicita otro." };
    case "session_not_found":
    case "session_expired":
    case "refresh_token_not_found":
    case "bad_jwt":
    case "reauthentication_needed":
      return expiredRecovery;
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
    case "over_sms_send_rate_limit":
      return {
        root: "Demasiados intentos. Espera unos minutos antes de volver a intentarlo.",
      };
    case "provider_disabled":
    case "oauth_provider_not_supported":
      return {
        root: "El acceso con Google no está disponible en este momento.",
      };
    case "signup_disabled":
      return { root: "El registro no está disponible en este momento." };
    case "email_provider_disabled":
      return {
        root: "El acceso por correo no está disponible en este momento.",
      };
    case "captcha_failed":
      return {
        root: "No se pudo verificar el captcha. Recarga la página e inténtalo de nuevo.",
      };
    case "validation_failed":
      return { root: "Revisa los datos introducidos e inténtalo de nuevo." };
    default:
      return { root: "Ha ocurrido un error. Inténtalo de nuevo." };
  }
}

export function getAuthMessage(errors: AuthErrors): string {
  return (
    errors.root ??
    errors.email ??
    errors.password ??
    errors.repeatPassword ??
    "Inténtalo de nuevo."
  );
}
