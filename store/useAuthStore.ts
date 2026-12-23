import { create } from "zustand";
import type { Credentials, User } from "@/features/auth/types/auth";
import {
  demo, demoPassword, googleDemo, passwordVerifier, readAccount,
  restoreUser, saveAccount, sessionKey,
} from "@/features/auth/utils/accounts";

type AuthState = {
  ready: boolean;
  user: User | null;
  restore: () => void;
  authenticate: (input: Credentials, remember: boolean) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  ready: false,
  user: null,
  restore() {
    try {
      set({ ready: true, user: restoreUser() });
    } catch {
      set({ ready: true, user: null });
    }
  },
  async authenticate(input, remember) {
    const email = input.email.trim().toLowerCase();
    const account = readAccount(email);
    let name: string;

    if (input.mode === "register") {
      name = input.name.trim();
      if (!name) throw new Error("Enter your full name.");
      if (input.password.length < 8 || !input.password.trim()) {
        throw new Error("Use at least 8 characters for your password.");
      }
      const salt = crypto.randomUUID();
      const verifier = await passwordVerifier(input.password, salt);
      saveAccount({ name, email, provider: "email", salt, verifier });
    } else if (input.mode === "google") {
      if (!/^[a-z0-9]+(?:\.[a-z0-9]+)*@gmail\.com$/.test(email)) {
        throw new Error("Enter a demo address ending in @gmail.com.");
      }
      if (account?.provider === "email") {
        throw new Error("This account uses a password. Log in with email instead.");
      }
      name = account?.name ?? (email === googleDemo.email ? googleDemo.name :
        email.split("@")[0].replaceAll(".", " ").replace(/\b\w/g, c => c.toUpperCase()));
      if (!account) saveAccount({ name, email, provider: "google" });
    } else if (email === demo.email && input.password === demoPassword) {
      name = demo.name;
    } else {
      if (account?.provider === "google") {
        throw new Error("Choose Continue with Google for this demo account.");
      }
      if (!account || await passwordVerifier(input.password, account.salt) !== account.verifier) {
        throw new Error("Incorrect email or password. Try again or create an account.");
      }
      name = account.name;
    }

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(sessionKey, email);
    (remember ? sessionStorage : localStorage).removeItem(sessionKey);
    set({ user: { email, name } });
  },
  logout() {
    sessionStorage.removeItem(sessionKey);
    localStorage.removeItem(sessionKey);
    set({ user: null });
  },
}));
