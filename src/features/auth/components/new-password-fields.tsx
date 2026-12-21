import { useState, type ReactElement } from "react";
import {
  minimumPasswordLength,
  type AuthErrors,
} from "@/features/auth/utils/auth-flows-error";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldDescription,
} from "@/shared/components/ui/field";
import { PasswordInput } from "./password-input";

export function NewPasswordFields({
  errors,
  label = "Contraseña",
}: {
  errors: AuthErrors;
  label?: string;
}): ReactElement {
  const [visible, setVisible] = useState(false);
  const [repeatVisible, setRepeatVisible] = useState(false);

  return (
    <>
      <Field data-invalid={!!errors.password}>
        <FieldLabel htmlFor="password">{label}</FieldLabel>
        <PasswordInput
          name="password"
          id="password"
          autoComplete="new-password"
          required
          aria-invalid={!!errors.password}
          visible={visible}
          onToggle={() => setVisible(!visible)}
        />
        {errors.password ? (
          <FieldError>{errors.password}</FieldError>
        ) : (
          <FieldDescription>
            Mínimo {minimumPasswordLength} caracteres.
          </FieldDescription>
        )}
      </Field>
      <Field data-invalid={!!errors.repeatPassword}>
        <FieldLabel htmlFor="repeat-password">Repite la contraseña</FieldLabel>
        <PasswordInput
          name="repeatPassword"
          id="repeat-password"
          autoComplete="new-password"
          required
          aria-invalid={!!errors.repeatPassword}
          visible={repeatVisible}
          onToggle={() => setRepeatVisible(!repeatVisible)}
        />
        {errors.repeatPassword && (
          <FieldError>{errors.repeatPassword}</FieldError>
        )}
      </Field>
    </>
  );
}
