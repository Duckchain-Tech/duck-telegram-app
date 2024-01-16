import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import { create } from "zustand";
import request from "@/utils/request";
import { useEffect } from "react";
import { StaticImageData } from "next/image";

// import { Wallet } from "@/sections/wallet/hooks";

import ImgBybit from "@/app/assets/images/bybit.png";
import ImgOkx from "@/app/assets/images/okx.png";

export type WithdrawalType = "stake" | "duck" | "okx" | "bybit";

interface ExchangeList {
  okx: {
    id: string;
    address: string;
    name: "OKX";
    logo: StaticImageData;
    typeId: number;
  };
  bybit: {
    id: string;
    address: string;
    name: "Bybit";
    logo: StaticImageData;
    typeId: number;
  };
}
interface ErrorType {
  uidError: string;
  addressError: string;
}
export const useAirdrop = create<{
  airdropStep: number;
  withdrawalType: WithdrawalType;
  withdrawalNum: number;
  stakeNum: number;
  withdrawalList: ExchangeList;
  showWithdrawal: boolean;
  isEdit: boolean;
  errorList: ErrorType;
  setAirdropStep: (airdropStep: number) => void;
  setWithdrawalType: (withdrawalType: WithdrawalType) => void;
  setWithdrawalNum: (withdrawalNum: number) => void;
  setStakeNum: (stakeNum: number) => void;
  setWithdrawalList: (withdrawalList: ExchangeList) => void;
  setShowWithdrawal: (showWithdrawal: boolean) => void;
  setIsEdit: (isEdit: boolean) => void;
  setErrorList: (errorList: ErrorType) => void;
}>((set) => ({
  airdropStep: 2,
  withdrawalType: "duck",
  withdrawalNum: 0,
  stakeNum: 0,
  withdrawalList: {
    okx: { id: "", name: "OKX", address: "", logo: ImgOkx, typeId: 1 },
    bybit: { id: "", name: "Bybit", address: "", logo: ImgBybit, typeId: 2 },
  },
  showWithdrawal: false,
  isEdit: false,
  errorList: {
    uidError: "",
    addressError: "",
  },
  setAirdropStep: (airdropStep) => set({ airdropStep }),
  setWithdrawalType: (withdrawalType) => set({ withdrawalType }),
  setWithdrawalNum: (withdrawalNum) => set({ withdrawalNum }),
  setStakeNum: (stakeNum) => set({ stakeNum }),
  setWithdrawalList: (withdrawalList) => set({ withdrawalList }),
  setShowWithdrawal: (showWithdrawal) => set({ showWithdrawal }),
  setIsEdit: (isEdit) => set({ isEdit }),
  setErrorList: (errorList) => set({ errorList }),
}));

export interface LinkListType {
  data: LinkItemType[];
  total: number;
}
export interface LinkItemType {
  walletType: number;
  walletName: any;
  address: string;
  claimable: number;
}
export function useLinkList() {
  return useSWR<LinkListType>(["/airdrop/wallet/bind/address/all"]);
}
