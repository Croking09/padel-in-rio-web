import { appRoutes } from "@/lib/app-routes";

export function getRedirectPath(value: string | null): string {
  if (
    !value?.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\r\n\t]/.test(value)
  )
    return appRoutes.HOME;

  return value;
}
