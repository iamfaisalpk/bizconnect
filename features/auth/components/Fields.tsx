import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const field = "mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base font-normal text-slate-950 shadow-xs outline-none placeholder:text-slate-500 focus:border-blue-600 focus:ring-3 focus:ring-blue-100";

export function EmailField({ gmail = false }: { gmail?: boolean }) {
  return (
    <label className="block font-medium">
      {gmail ? "Demo Gmail address" : "Email address"}
      <input className={field} type="email" name="email" required maxLength={254}
        autoComplete={gmail ? "off" : "email"} placeholder={gmail ? "name@gmail.com" : "you@company.com"} />
    </label>
  );
}

export function NameField() {
  return (
    <label className="block font-medium">
      Full name
      <input className={field} name="name" required autoComplete="name" maxLength={90}
        pattern=".*\S.*" placeholder="Your full name" />
    </label>
  );
}

export function PasswordField({ mode }: { mode: "login" | "register" | "confirm" }) {
  const [visible, setVisible] = useState(false);
  const [strength, setStrength] = useState(0);
  const confirm = mode === "confirm";
  const label = confirm ? "Confirm password" : "Password";
  const Icon = visible ? EyeOff : Eye;

  return (
    <div>
      <label htmlFor={mode} className="font-medium">{label}</label>
      <div className="relative">
        <input id={mode} name={confirm ? "confirm" : "password"} required
          type={visible ? "text" : "password"} className={field + " pr-12"}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          placeholder={confirm ? "Repeat your password" : mode === "register" ? "At least 8 characters" : "Enter your password"}
          minLength={mode === "login" ? 1 : 8} maxLength={128}
          onChange={({ target }) => {
            target.setCustomValidity("");
            if (mode !== "register") return;
            const value = target.value;
            const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^\w\s]/].filter(re => re.test(value)).length;
            setStrength(!value ? 0 : value.length < 8 ? 1 :
              Math.min(4, variety + Number(value.length >= 12)));
          }} />
        <button type="button" aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          onClick={() => setVisible(!visible)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-500 hover:text-blue-700">
          <Icon size={18} />
        </button>
      </div>
      {mode === "register" && (
        <div className="mt-2 flex items-center gap-2 text-xs text-slate-600" aria-live="polite">
          <div className="flex flex-1 gap-1" aria-hidden="true">
            {[1, 2, 3, 4].map(n => (
              <span key={n} className={`h-1 flex-1 rounded ${n > strength ? "bg-slate-200" :
                strength < 2 ? "bg-red-500" : strength < 4 ? "bg-amber-500" : "bg-emerald-500"}`} />
            ))}
          </div>
          {["8+ characters", "Weak", "Fair", "Good", "Strong"][strength]}
        </div>
      )}
    </div>
  );
}

export function Terms() {
  return (
    <div>
      <label className="flex items-start gap-2">
        <input className="mt-0.5 size-4 accent-blue-600" type="checkbox" required name="terms" />
        I agree to the demo terms and conditions
      </label>
      <details className="ml-6 mt-1 text-xs text-slate-600">
        <summary className="cursor-pointer text-blue-700">View terms</summary>
        <p className="mt-1">Use fictional details only. This prototype saves demo accounts in this browser. Anyone with browser access can change the data. Clear site data to remove it.</p>
      </details>
    </div>
  );
}
