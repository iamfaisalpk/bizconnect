import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { googleDemo } from "@/features/auth/utils/accounts";
import { EmailField, Terms } from "@/features/auth/components/Fields";

export function DemoDialog({ google, busy, onClose, onGoogle }: {
  google: boolean;
  busy: boolean;
  onClose: () => void;
  onGoogle: (email: string) => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={onClose}
      className="m-auto w-[92%] max-w-sm rounded-2xl bg-white p-6 text-sm text-slate-900 shadow-xl backdrop:bg-slate-950/45">
      <div className="flex items-center justify-between">
        <h2 id="dialog-title" className="text-xl font-semibold">{google ? "Choose a demo account" : "Reset password"}</h2>
        <button type="button" aria-label="Close" onClick={onClose}><X size={20} /></button>
      </div>
      <p className="my-4 text-slate-600">
        {google ? "Simulated Google sign-in. No connection to Google. A new address creates a local demo account."
          : "This demo simulates a reset request. No email is sent and your password stays the same."}
      </p>
      {sent ? (
        <p role="status" className="rounded-lg bg-blue-50 p-4">Reset request simulated. You can log in with the demo account below.</p>
      ) : (
        <form onSubmit={async event => {
          event.preventDefault();
          if (!google) {
            setSent(true);
            return;
          }
          const email = String(new FormData(event.currentTarget).get("email"));
          try {
            await onGoogle(email);
          } catch (reason) {
            setError(reason instanceof Error ? reason.message : "Try another Gmail address.");
          }
        }}>
          <fieldset disabled={busy} className="space-y-4">
            {google && (
              <button type="button" className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left hover:bg-blue-50"
                onClick={event => {
                  const input = event.currentTarget.form?.elements.namedItem("email") as HTMLInputElement;
                  input.value = googleDemo.email;
                  setError("");
                }}>
                <span className="grid size-10 place-items-center rounded-full bg-blue-100 font-semibold text-blue-800">AM</span>
                <span className="min-w-0 break-all"><strong className="block">{googleDemo.name}</strong>{googleDemo.email}</span>
              </button>
            )}
            <EmailField gmail={google} />
            {google && <Terms />}
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <button className="h-11 w-full rounded-lg bg-blue-600 font-semibold text-white hover:bg-blue-700">
              {busy ? "Signing in…" : google ? "Continue" : "Simulate reset"}
            </button>
          </fieldset>
        </form>
      )}
    </dialog>
  );
}
