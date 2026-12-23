import { Check } from "lucide-react";
import { ProfilePreview } from "@/features/home/ProfilePreview";
import styles from "@/features/home/home.module.css";

export function About() {
  return (
    <section id="about" className={`${styles.wrap} grid items-center gap-12 lg:grid-cols-2`}>
      <div className="mx-auto max-w-md">
        <span className="font-semibold text-blue-600">About BizConnect</span>
        <h2 className="mt-4 text-left!">See what your customers see</h2>
        <p className="mt-5 text-lg leading-relaxed">BizConnect gives every business a public page that opens in a browser. Try this sample café profile to see how customers can find a branch or check today’s offer.</p>
        <p className="mt-5 flex items-center gap-2 font-medium"><Check className="text-blue-600" /> No customer app required</p>
      </div>
      <ProfilePreview expanded />
    </section>
  );
}
