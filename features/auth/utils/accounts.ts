import type { Account, User } from "@/features/auth/types/auth";

export const demo = { name: "Maya Rao", email: "demo@bizconnect.test" };
export const demoPassword = "BizDemo!2026";
export const googleDemo = { name: "Alex Morgan", email: "alex.bizdemo@gmail.com" };

export const sessionKey = "bizconnect.session";
const accountKey = (email: string) => "bizconnect.account." + email;

export function readAccount(email: string): Account | null {
  const raw = localStorage.getItem(accountKey(email));
  if (!raw) return null;
  const account = JSON.parse(raw) as Account;
  if (account?.email !== email || typeof account.name !== "string" ||
      !(account.provider === "google" || (account.provider === "email" &&
        typeof account.salt === "string" && typeof account.verifier === "string"))) {
    throw new Error("This demo account is unreadable. Try another email.");
  }
  return account;
}

export function saveAccount(account: Account) {
  if (account.email === demo.email || readAccount(account.email)) {
    throw new Error("This email is already registered. Log in instead.");
  }
  localStorage.setItem(accountKey(account.email), JSON.stringify(account));
}

export function restoreUser(): User | null {
  const email = sessionStorage.getItem(sessionKey) || localStorage.getItem(sessionKey);
  if (!email) return null;
  if (email === demo.email) return demo;
  const account = readAccount(email);
  return account ? { name: account.name, email } : null;
}

export async function passwordVerifier(password: string, salt: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", iterations: 600000, salt: encoder.encode(salt) },
    key, 256,
  );
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
