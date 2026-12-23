import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { useBusinessStore } from "@/store/useBusinessStore";
import { sessionKey } from "@/features/auth/utils/accounts";

export function useAuthGate(page: "guest" | "onboarding" | "dashboard") {
  const { ready, user, restore } = useAuthStore();
  const owner = useBusinessStore(state => state.owner);
  const completed = useBusinessStore(state => state.completed);
  const load = useBusinessStore(state => state.load);
  const email = user?.email ?? null;
  const router = useRouter();

  useEffect(() => {
    restore();
    function sync(event: StorageEvent) {
      const { owner, load } = useBusinessStore.getState();
      if (owner && event.key === "bizconnect.business." + owner) load(owner, true);
      if (event.key === sessionKey || event.key === null) restore();
    }
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", restore);
    };
  }, [restore]);

  useEffect(() => {
    if (ready) load(email);
  }, [ready, email, load]);

  const loaded = ready && owner === email;
  const destination = !user ? "guest" : completed ? "dashboard" : "onboarding";
  const paths = { guest: "/login", onboarding: "/onboarding/business", dashboard: "/dashboard" };
  const redirect = loaded && page !== destination ? paths[destination] : null;

  useEffect(() => {
    if (redirect) router.replace(redirect);
  }, [redirect, router]);

  return { user, visible: loaded && !redirect };
}
