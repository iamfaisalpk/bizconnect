import AuthPage from "@/features/auth/components/AuthPage";

export const metadata = { title: "Log in | BizConnect" };

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
