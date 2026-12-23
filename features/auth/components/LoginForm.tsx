import { EmailField, PasswordField } from "@/features/auth/components/Fields";

export function LoginForm({ onForgot }: { onForgot: () => void }) {
  return (
    <>
      <EmailField />
      <PasswordField mode="login" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* <label className="flex items-center gap-2">
          <input name="remember" onChange={event => onRemember(event.target.checked)} type="checkbox" className="size-4 accent-blue-600" />
          Remember me
        </label> */}
        <button type="button" onClick={onForgot} className="font-medium text-blue-700 hover:underline">
          Forgot password?
        </button>
      </div>
    </>
  );
}

export function DemoAccount() {
  return (
    <>
    </>
  );
}
