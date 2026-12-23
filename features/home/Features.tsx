import { motion } from "framer-motion";
import { Building2, MapPin, QrCode, Share2, Tags } from "lucide-react";
import styles from "@/features/home/home.module.css";

const features = [
  [Building2, "Business Profile", "Keep your logo, opening hours and contact details together on one branded page."],
  [MapPin, "Multiple Branches", "Give each location its own address, directions and hours so customers can find the right branch."],
  [Share2, "Social Media", "Bring Instagram, Facebook, WhatsApp and X together so customers can choose how to connect."],
  [Tags, "Offers & Promotions", "Publish a weekend special or a seasonal discount on your profile."],
  [QrCode, "QR Code Generation", "Download a QR code for your page and print it on menus, packaging or signs."],
] as const;

export function Features() {
  return (
    <section id="features" className={styles.wrap}>
      <h2>Everything your business needs</h2>
      <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {features.map(([Icon, title, copy], index) =>
          <motion.article key={title} initial={{ y: 15 }} whileInView={{ y: 0 }} viewport={{ once: true }}
            transition={{ delay: index * 0.06 }} className="rounded-2xl border border-slate-200 p-5 shadow-xs">
            <Icon size={45} className="mb-5 rounded-xl bg-blue-50 p-2.5 text-blue-600" />
            <h3>{title}</h3><p>{copy}</p>
          </motion.article>)}
      </div>
    </section>
  );
}
