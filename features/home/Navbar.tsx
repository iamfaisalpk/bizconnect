"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Menu, X } from "lucide-react";

import { Brand, GetStartedButton, navigation } from "@/features/home/HomeShared";
import styles from "@/features/home/home.module.css";

function NavigationLinks({ onSelect }: { onSelect?: () => void }) {
  return (
    <>
      {navigation.map(([label, href]) => (
        <a key={href} href={href} onClick={onSelect}>
          {label}
        </a>
      ))}
    </>
  );
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const MenuIcon = isMenuOpen ? X : Menu;

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && isMenuOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  }

  return (
    <header
      className="relative z-10 border-b border-slate-200/80"
      onKeyDown={handleKeyDown}
    >
      <div className={`${styles.wrap} flex h-19 items-center justify-between gap-3`}>
        <Brand />

        <nav aria-label="Main" className="hidden gap-7 md:flex lg:gap-10">
          <NavigationLinks />
        </nav>

        <div className="flex items-center gap-3 sm:gap-6">
          <a href="/login" className="hidden sm:block">
            Login
          </a>

          <GetStartedButton />

          <button
            ref={menuButton}
            type="button"
            className="py-2 md:hidden"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <MenuIcon aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full flex flex-col gap-5 bg-white p-6 shadow-lg md:hidden"
      >
        <NavigationLinks onSelect={closeMenu} />
        <a href="/login" className="sm:hidden" onClick={closeMenu}>
          Login
        </a>
      </nav>
    </header>
  );
}
