import { Brand, navigation } from "@/features/home/HomeShared";
import { SocialLinks } from "@/features/home/ProfilePreview";
import styles from "@/features/home/home.module.css";

export function Footer() {
  return (
    <footer className={`${styles.wrap} flex flex-col items-center justify-between gap-7 py-12 lg:flex-row`}>
      <div className="min-w-0 text-center lg:text-left"><Brand /><p className="mt-2 text-sm">One link for every location.</p></div>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6">
        {navigation.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
      </nav>
      <SocialLinks />
    </footer>
  );
}
