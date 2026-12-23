import { EmailField, NameField, PasswordField, Terms } from "@/features/auth/components/Fields";

export function RegisterForm() {
  return (
    <>
      <NameField />
      <EmailField />
      <PasswordField mode="register" />
      <PasswordField mode="confirm" />
      <Terms />
    </>
  );
}
