import { Building2, ScanLine, UserPlus } from "lucide-react";
import styles from "@/features/home/home.module.css";

const steps = [
  [UserPlus, "Create your account", "Sign up with your business name and email."],
  [Building2, "Build your profile", "Add your branding, locations, social links and current offers."],
  [ScanLine, "Share your QR code", "Display your code in store or share your link online."],
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 text-center">
      <div className={styles.wrap}>
        <h2>How it works</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map(([Icon, title, copy], i) => <li key={title}>
            <Icon className="mx-auto mb-5 text-blue-600" size={32} />
            <h3>{i + 1}. {title}</h3><p className="mx-auto max-w-72">{copy}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
