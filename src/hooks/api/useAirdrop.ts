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
export interface ExchangeType {
  exchangeTypeId: number;
  exchangeTypeName: "okx" | "bybit";
  exchangeTypeIcon: string;
  exchangeUniId: string;
  exchangeWallet: string;
}
export function useExchangeList() {
  const { withdrawalList, setWithdrawalList } = useAirdrop();
  const res = useSWR<ExchangeType[]>(["/airdrop/exchange/wallet/bind/list"]);
  const { data } = res;
  useEffect(() => {
    if (data) {
      const newWithdrawalList = withdrawalList;
      data.map((item) => {
        if (newWithdrawalList[item.exchangeTypeName]?.name) {
          newWithdrawalList[item.exchangeTypeName].address =
            item.exchangeWallet;
          newWithdrawalList[item.exchangeTypeName].id = item.exchangeUniId;
          newWithdrawalList[item.exchangeTypeName].typeId = item.exchangeTypeId;
        }
      });
      setWithdrawalList(newWithdrawalList);
    }
  }, [data]);
  return res;
}
export function useBindExchange() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { wallet: string; type: number; exchangeUniId: string }
  >(
    "/airdrop/exchange/wallet/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useUpdataExchange() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { wallet: string; type: number; exchangeUniId: string }
  >(
    "/airdrop/exchange/wallet/update",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export interface AirdropDetailType {
  unclaimed: {
    total: number;
    claimable: number;
    available_at_public: number;
  };
  claimed: {
    total: number;
    claimed_list: ClaimedItem[];
  };
}
interface ClaimedItem {
  claimName: string;
  claimTotal: number;
}
export function useAirdropDetail() {
  const { setWithdrawalNum, setStakeNum } = useAirdrop();
  const res = useSWR<AirdropDetailType>(["/airdrop/claim/info"]);
  const { data } = res;
  useEffect(() => {
    setWithdrawalNum(0);
    if (data) {
      setWithdrawalNum(data.unclaimed.claimable);
      setStakeNum(data.unclaimed.available_at_public);
    }
  }, [data]);
  return res;
}
export function useStakeAirdrop() {
  return useSWRMutation<boolean, any, string, {}>(
    "/airdrop/staking",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useCollectAirdrop() {
  return useSWRMutation<boolean, any, string, { collectType: number }>(
    "/airdrop/collect",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useClaimAirdrop() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { collectType: number; airdropAddress: string }
  >(
    "/airdrop/collect",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useIsClaim() {
  return useSWR<boolean>(["/airdrop/claimed/is/chain"]);
}
