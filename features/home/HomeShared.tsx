import { ArrowRight, Link2 } from "lucide-react";
import styles from "@/features/home/home.module.css";

export const navigation = [
  ["Features", "#features"],
  ["How It Works", "#how-it-works"],
  ["About", "#about"],
];

export function Brand({ href = "#top", compact = false }: { href?: string; compact?: boolean } = {}) {
  return <a href={href} className="inline-flex items-center gap-2 text-2xl font-bold tracking-tighter">
    <span className="grid size-10 place-items-center rounded-xl bg-blue-600 text-white">
      <Link2 size={29} strokeWidth={2.8} className="-rotate-45" />
    </span><span className={compact ? "sr-only" : undefined}>BizConnect</span>
  </a>;
}

export function GetStartedButton() {
  return <a className={styles.primary} href="/register">Get Started <ArrowRight size={18} /></a>;
}
