import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, ChevronDown, Coffee, Globe, MapPin, MessageCircle, Tag } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import cafe from "@/features/home/cafe.jpg";
import styles from "@/features/home/home.module.css";

const networks = [
  ["Instagram", "https://www.instagram.com/", "bg-linear-to-tr from-orange-400 via-pink-600 to-purple-600",
    <svg key="instagram" width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.5"/><circle cx="18" cy="6" r=".5"/>
    </svg>],
  ["Facebook", "https://www.facebook.com/", "bg-[#1877f2]",
    <span key="facebook" className="translate-y-1 font-[Arial] text-[32px] font-bold">f</span>],
  ["WhatsApp", "https://www.whatsapp.com/", "bg-[#18bd60]", <MessageCircle key="whatsapp" size={22}/>],
  ["X", "https://x.com/", "bg-black", <span key="x" className="text-xl">𝕏</span>],
] as const;

export function SocialLinks({ demo = false }: { demo?: boolean }) {
  return <div className="flex justify-center gap-3">
    {networks.map(([name, href, color, icon]) =>
      <a key={name} aria-label={name} href={href} target="_blank" rel="noopener noreferrer"
        className={`grid size-10 place-items-center overflow-hidden rounded-full text-white transition-transform motion-safe:hover:-translate-y-1 ${color}`}>{icon}</a>)}
    {demo && <a href="#about" aria-label="See public profile" className="grid size-10 place-items-center rounded-full bg-slate-100 text-slate-700"><Globe size={21}/></a>}
  </div>;
}

const subscribe = () => () => {};
function ScanCard() {
  const url = useSyncExternalStore(subscribe, () => window.location.origin + "/#about", () => "");
  return <a href="#about" className={styles.scan}>
    <div className="aspect-square">
      {url && <QRCodeSVG value={url} size={116} fgColor="#101c35" className="h-auto w-full" />}
    </div>
    <span className="mt-3 block text-center font-semibold">Scan to view</span>
  </a>;
}

export function ProfilePreview({ expanded = false }: { expanded?: boolean }) {
  const [showLocations, setShowLocations] = useState(expanded);
  const [showOffer, setShowOffer] = useState(expanded);
  return <motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} transition={{ duration: 0.65 }} viewport={{ once: true }}
    className={`min-w-0 ${expanded ? styles.full : styles.preview}`}>
    <div className={styles.card}>
      <Image src={cafe} alt="Pour-over coffee at Brew & Co." loading={expanded ? "lazy" : "eager"}
        sizes="(max-width: 480px) 95vw, 430px" className="h-36 w-full object-cover" />
      <div className="px-5 pb-5 text-center">
        <div className="relative mx-auto -mt-10 grid size-20 place-items-center rounded-full border-4 border-white bg-[#382317] text-amber-100">
          <Coffee size={38} strokeWidth={1.5}/>
        </div>
        <h3 className="mt-2 flex items-center justify-center gap-1.5 text-2xl!">Brew &amp; Co. <BadgeCheck className="fill-blue-600 text-white" size={24}/></h3>
        <p className="mb-5 text-sm">Specialty Coffee &amp; Bakery</p>
        <SocialLinks demo={!expanded} />
        <div className="mt-6 space-y-3 text-left text-sm">
          <div className="rounded-xl border border-slate-200">
            <button aria-expanded={showLocations} onClick={() => setShowLocations(!showLocations)}>
              <MapPin className="text-blue-600" size={19}/> 2 Branches <ChevronDown size={16}/>
            </button>
            {showLocations && <p className="px-4 pb-4 leading-6">Indiranagar · 12th Main Road<br/>Koramangala · 5th Block<br/>Bengaluru · Daily 8 am – 9 pm</p>}
          </div>
          <div className="rounded-xl bg-blue-50 text-blue-700">
            <button aria-expanded={showOffer} onClick={() => setShowOffer(!showOffer)}>
              <Tag size={18}/> 20% off your first order <ChevronDown size={16}/>
            </button>
            {showOffer && <p className="px-4 pb-4">Show this offer at either café on your first visit. Valid Monday to Friday.</p>}
          </div>
        </div>
      </div>
    </div>
    {!expanded && <ScanCard />}
  </motion.div>;
}
