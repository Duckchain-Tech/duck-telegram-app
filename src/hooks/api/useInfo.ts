import { useEffect } from "react";
import useSWR from "swr";
import { create } from "zustand";
import useSWRMutation from "swr/mutation";
import request from "@/utils/request";

// import { useSmartAccountStore } from "../useSmartAccount";

export interface InfoType {
  boxAmount: number;
  decibels: number;
  duckName: null | string;
  quackRecords: string[];
  quackTimes: number;
  cardId: number;
  defaultName: string;
  hasInviter: boolean;
  particleWallet: string;
  eggs: number;
  hasInviterCode: string;
  qai: number;
}

export const useQuackData = create<{
  duckName: string | null;
  decibel: number | null;
  status: boolean;
  step: number;
  eggs: number;
  hasInviterCode: string;
  particleAddress: string | null;
  qai: number;
  setStatus: (status: boolean) => void;
  setDuckName: (duckName: string | null) => void;
  setStep: (step: number) => void;
  setDecibel: (decibel: number | null) => void;
  setEggs: (eggs: number) => void;
  setHasInviterCode: (hasInviterCode: string) => void;
  setParticleAddress: (particleAddress: string | null) => void;
  setQai: (qai: number) => void;
}>((set) => ({
  duckName: null,
  decibel: 0,
  status: false,
  step: 1,
  eggs: 0,
  hasInviterCode: "",
  particleAddress: null,
  qai: -1,
  setStatus: (status) => set({ status }),
  setDuckName: (duckName) => set({ duckName }),
  setStep: (step) => set({ step }),
  setDecibel: (decibel) => set({ decibel }),
  setEggs: (eggs) => set({ eggs }),
  setHasInviterCode: (hasInviterCode) => set({ hasInviterCode }),
  setParticleAddress: (particleAddress) => set({ particleAddress }),
  setQai: (qai) => set({ qai }),
}));

export function useInfo() {
  const {
    setDecibel,
    setDuckName,
    setEggs,
    setHasInviterCode,
    setParticleAddress,
    setQai,
  } = useQuackData();
  // const smartAddress = useSmartAccountStore((state) => state.smartAddress);

  const res = useSWR<InfoType>(["/user/info"]);
  const { data } = res;

  useEffect(() => {
    setDecibel(data ? data?.decibels : null);
    setDuckName(data ? data?.duckName : null);
    setEggs(data?.eggs ?? 0);
    setHasInviterCode(data?.hasInviterCode ?? "");
    setParticleAddress(data?.particleWallet ?? null);
    setQai(data?.qai ?? 0);
  }, [data]);
  return res;
}
export function useBindName() {
  return useSWRMutation<boolean, any, string, { duckName: string | any }>(
    "/user/set_duck_name",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}

export function useBindCode() {
  const { mutate } = useInfo();
  const res = useSWRMutation<
    boolean,
    any,
    string,
    { inviteCode: string | any }
  >(
    "/user/bind_invite",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      mutate();
    }
  }, [data]);
  return res;
}
