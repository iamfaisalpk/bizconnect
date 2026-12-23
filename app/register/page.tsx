import AuthPage from "@/features/auth/components/AuthPage";

export const metadata = { title: "Create account | BizConnect" };

export default function RegisterPage() {
  return <AuthPage mode="register" />;
}
