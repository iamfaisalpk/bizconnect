"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, LoaderCircle, MapPin, QrCode, Share2, Store, Tag } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "@/features/home/HomeShared";
import { DemoDialog } from "@/features/auth/components/DemoDialog";
import { DemoAccount, LoginForm } from "@/features/auth/components/LoginForm";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { useAuthGate } from "@/features/auth/hooks/useAuthGate";
import type { Credentials } from "@/features/auth/types/auth";
import { useAuthStore } from "@/store/useAuthStore";

function IdentityPanel() {
  return (
    <aside className="relative hidden overflow-hidden bg-linear-to-br from-blue-700 to-blue-950 px-10 text-white lg:grid lg:place-items-center">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="relative text-center">
        <div aria-hidden="true" className="relative mx-auto mb-14 grid size-80 place-items-center rounded-full border border-blue-200/30">
          <div className="absolute size-56 rounded-full border border-blue-200/40" />
          <div className="grid size-36 -rotate-6 place-items-center rounded-3xl bg-white text-blue-700 shadow-2xl">
            <QrCode size={108} strokeWidth={1.7} />
          </div>
          {([
            [Store, "left-4 top-4"], [MapPin, "right-0 top-10"],
            [Tag, "bottom-1 right-10"], [Share2, "bottom-12 left-0"],
          ] as const).map(([Icon, position], index) => (
            <span key={index} className={`absolute grid size-14 place-items-center rounded-2xl border border-blue-300/50 bg-blue-600 shadow-lg ${position}`}>
              <Icon />
            </span>
          ))}
        </div>
        <p className="text-4xl font-semibold tracking-tight">One link for every<br />business location.</p>
        <p className="mx-auto mt-4 max-w-xs leading-relaxed text-blue-100">Share your branches, social links and latest offers with a single scan.</p>
      </div>
    </aside>
  );
}

export default function AuthPage({ mode }: { mode: "login" | "register" }) {
  const { visible } = useAuthGate("guest");
  const authenticate = useAuthStore(state => state.authenticate);
  const [dialog, setDialog] = useState<"google" | "reset" | null>(null);
  const [busy, setBusy] = useState(false);

  const register = mode === "register";

  async function submit(input: Credentials) {
    setBusy(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      if (input.mode === "register" && !crypto.subtle) throw new Error("Open this demo on localhost or HTTPS.");
      await authenticate(input, false);
      setDialog(null);
      setBusy(false);
      toast.success(input.mode === "register" ? "Account created" : "Signed in");
    } catch (reason) {
      setBusy(false);
      const message = reason instanceof Error && !(reason instanceof DOMException)
        ? reason.message : "Allow browser storage and use HTTPS or localhost for this demo.";
      toast.error(message);
      if (input.mode === "google") throw new Error(message);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const email = String(values.get("email"));
    const password = String(values.get("password"));
    if (register && password !== values.get("confirm")) {
      const confirm = form.elements.namedItem("confirm") as HTMLInputElement;
      confirm.setCustomValidity("Passwords must match.");
      confirm.reportValidity();
      toast.error("Passwords must match.");
      return;
    }
    void submit(register
      ? { mode, email, password, name: String(values.get("name")) }
      : { mode, email, password });
  }

  if (!visible) return <div role="status" className="m-auto">Checking session…</div>;

  return (
    <MotionConfig reducedMotion="user">
      <main className="grid min-h-dvh bg-white font-sans text-slate-900 scheme-light lg:grid-cols-[45%_55%] [&_button]:cursor-pointer [&_button:disabled]:cursor-wait">
        <IdentityPanel />
        <div className="flex flex-col justify-center px-5 py-8 sm:px-10">
          <motion.div initial={{ y: 10 }} animate={{ y: 0 }} className="mx-auto w-full max-w-104 text-sm">
            <Brand href="/" />
            <h1 className="mt-7 text-3xl font-bold tracking-tight">{register ? "Create your account" : "Welcome back"}</h1>
            <p className="mt-2 text-slate-600">Browser-only demo. Use fictional details and a test password.</p>
            <button type="button" disabled={busy} onClick={() => setDialog("google")}
              className="mt-6 flex min-h-11 w-full items-center justify-center gap-3 rounded-lg border border-slate-300 font-semibold shadow-xs hover:bg-slate-50">
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" strokeWidth="4">
                <path stroke="#EA4335" d="M4 8a9 9 0 0 1 14-3" />
                <path stroke="#FBBC05" d="M4 8a9 9 0 0 0 0 8" />
                <path stroke="#34A853" d="M4 16a9 9 0 0 0 14 3" />
                <path stroke="#4285F4" d="M18 19q3-2.5 3-7h-9" />
              </svg>
              Continue with Google
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">Demo</span>
            </button>
            <div className="my-5 flex items-center gap-3 text-xs text-slate-500 before:h-px before:flex-1 before:bg-slate-200 after:h-px after:flex-1 after:bg-slate-200">or use email</div>

            <form onSubmit={handleSubmit} onChange={event => {
              const target = event.target;
              if (target instanceof HTMLInputElement && target.name === "password") {
                const confirm = event.currentTarget.elements.namedItem("confirm") as HTMLInputElement | null;
                confirm?.setCustomValidity("");
              }
            }}>
              <fieldset className="space-y-4" disabled={busy}>
                {register ? <RegisterForm /> : <LoginForm onForgot={() => setDialog("reset")} />}
                <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-base font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-70">
                  {busy ? <><LoaderCircle className="animate-spin" size={18} />Please wait…</> :
                    <>{register ? "Create Account" : "Login"}<ArrowRight size={18} /></>}
                </button>
              </fieldset>
            </form>
            <p className="mt-5 text-center text-slate-600">
              {register ? "Already have an account? " : "New to BizConnect? "}
              <Link className="font-semibold text-blue-700 hover:underline" href={register ? "/login" : "/register"}>
                {register ? "Log in" : "Create an account"}
              </Link>
            </p>
            {!register && <DemoAccount />}
          </motion.div>
        </div>
        {dialog && <DemoDialog google={dialog === "google"} busy={busy} onClose={() => setDialog(null)}
          onGoogle={email => submit({ mode: "google", email })} />}
      </main>
    </MotionConfig>
  );
}
