export type User = { name: string; email: string };

export type Account = User & (
  | { provider: "google" }
  | { provider: "email"; salt: string; verifier: string }
);

export type Credentials =
  | { mode: "register"; name: string; email: string; password: string }
  | { mode: "login"; email: string; password: string }
  | { mode: "google"; email: string };
