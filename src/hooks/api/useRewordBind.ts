import { useEffect } from "react";
import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import request from "@/utils/request";
import { create } from "zustand";
export type Wallet = "okx" | "tomo" | "duck" | "okxTon" | "ton";
interface RewordBindType {
  wallet: string;
  walletType: string;
}
export const useRewordAddress = create<{
  rewordBindAddress: string;
  claimBindAddress: string;
  rewordBindWallet: Wallet;
  claimBindWallet: Wallet;
  isFirst: boolean;
  setRewordBindAddress: (rewordBindAddress: string) => void;
  setClaimBindAddress: (claimBindAddress: string) => void;
  setRewordBindWallet: (rewordBindWallet: Wallet) => void;
  setClaimBindWallet: (claimBindWallet: Wallet) => void;
  setIsFirst: (isFirst: boolean) => void;
}>((set) => ({
  rewordBindAddress: "",
  claimBindAddress: "",
  rewordBindWallet: "duck",
  claimBindWallet: "duck",
  isFirst: true,
  setRewordBindAddress: (rewordBindAddress) => set({ rewordBindAddress }),
  setClaimBindAddress: (claimBindAddress) => set({ claimBindAddress }),
  setRewordBindWallet: (rewordBindWallet) => set({ rewordBindWallet }),
  setClaimBindWallet: (claimBindWallet) => set({ claimBindWallet }),
  setIsFirst: (isFirst) => set({ isFirst }),
}));
export function useSearchRewordBind() {
  const { setRewordBindAddress, setRewordBindWallet } = useRewordAddress();
  const res = useSWR<RewordBindType>(["/property/collect/wallet/info"]);
  const { data } = res;
  useEffect(() => {
    if (data) {
      setRewordBindAddress(data.wallet);
      if (["okx", "tomo"].includes(data.walletType)) {
        setRewordBindWallet(data.walletType as Wallet);
      }
    }
  }, [data]);
  return res;
}
export function useRewordBind() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { walletAddress: string; walletType: number }
  >(
    "/property/collect/wallet/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}

export function useSearchClaimIsbind() {
  const { setClaimBindAddress, setClaimBindWallet } = useRewordAddress();
  const res = useSWR<RewordBindType>(["/airdrop/collect/wallet/info "]);
  const { data } = res;
  useEffect(() => {
    if (data) {
      setClaimBindAddress(data.wallet);
      if (["okxTon", "ton"].includes(data.walletType)) {
        setClaimBindWallet(data.walletType as Wallet);
      }
    }
  }, [data]);
  return res;
}
export function useClalimBindWallet() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { walletAddress: string; walletType: number }
  >(
    "/airdrop/collect/wallet/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
