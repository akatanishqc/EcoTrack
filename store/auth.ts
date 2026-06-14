import { create } from "zustand";
import type { Session, User } from "@supabase/supabase-js";

export interface AuthState {
  session: Session | null;
  user: User | null;
  walletAddress: string | null;
  setSession: (session: Session | null) => void;
  setWalletAddress: (address: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  walletAddress: null,
  setSession: (session) => set({ session, user: session?.user ?? null }),
  setWalletAddress: (address) => set({ walletAddress: address }),
}));
