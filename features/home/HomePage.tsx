"use client";

import { MotionConfig } from "framer-motion";
import { Navbar } from "@/features/home/Navbar";
import { Hero } from "@/features/home/Hero";
import { Features } from "@/features/home/Features";
import { HowItWorks } from "@/features/home/HowItWorks";
import { About } from "@/features/home/About";
import { CTA } from "@/features/home/CTA";
import { Footer } from "@/features/home/Footer";
import styles from "@/features/home/home.module.css";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className={`${styles.home} bg-white font-sans text-[#101c35]`}>
        <Navbar />
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <About />
          <CTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
