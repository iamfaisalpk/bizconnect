import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "@/features/home/HomeShared";
import { useAuthStore } from "@/store/useAuthStore";

export function AccountHeader({ disabled = false }: { disabled?: boolean }) {
  const logout = useAuthStore(state => state.logout);
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-8">
        <Brand href="/" />
        <button type="button" disabled={disabled} className="flex cursor-pointer items-center gap-1 text-sm font-medium hover:text-blue-700"
          onClick={() => { logout(); toast.success("Logged out"); }}>
          <LogOut size={16} /> Log out
        </button>
      </div>
    </header>
  );
}
