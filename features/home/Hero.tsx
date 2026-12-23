import { motion } from "framer-motion";
import { ChevronDown, QrCode } from "lucide-react";
import { GetStartedButton } from "@/features/home/HomeShared";
import { ProfilePreview } from "@/features/home/ProfilePreview";
import styles from "@/features/home/home.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.wrap} grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-3 lg:py-22`}>
        <motion.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}
          className="min-w-0 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-sm font-medium text-blue-700">
            <QrCode size={16} /> Digital business profiles
          </span>
          <h1 className="my-6 font-bold">One Business.<br />One Link.<br /><span className="text-blue-600">One Digital Identity.</span></h1>
          <p className="mx-auto max-w-124 text-lg leading-relaxed lg:mx-0">
            Bring your business profile, branches, social links and offers together on one page. Share it with customers through a single link or QR code.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <GetStartedButton />
            <a href="#features" className={styles.secondary}>Explore Features <ChevronDown size={17} /></a>
          </div>
        </motion.div>
        <ProfilePreview />
      </div>
    </section>
  );
}
