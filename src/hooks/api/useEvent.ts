import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import { create } from "zustand";
import request from "@/utils/request";
import { useEffect } from "react";

import { useInfo } from "./useInfo";
import useExperienceInfo from "./useExperience";

import Web3 from "web3";
import { abi, testStarAddress } from "../testStarAbi";

export const useMintData = create<{
  remainingMints: number;
  currentlyInvited: number;
  starBalance: number;
  tonBalance: number;
  totalNft: number;
  drawList: DrawItemType[];
  spinNum: number;
  setStarBalance: (starBalance: number) => void;
  setTonBalance: (tonBalance: number) => void;
  setRemainingMints: (remainingMints: number) => void;
  setCurrentlyInvited: (currentlyInvited: number) => void;
  setTotalNft: (totalNft: number) => void;
  setDrawList: (drawList: DrawItemType[]) => void;
  setSpinNum: (spinNum: number) => void;
}>((set) => ({
  remainingMints: 0,
  currentlyInvited: 0,
  starBalance: 0,
  tonBalance: 0,
  totalNft: 0,
  drawList: [],
  spinNum: 0,
  setStarBalance: (starBalance) => set({ starBalance }),
  setTonBalance: (tonBalance) => set({ tonBalance }),
  setRemainingMints: (remainingMints) => set({ remainingMints }),
  setCurrentlyInvited: (currentlyInvited) => set({ currentlyInvited }),
  setTotalNft: (totalNft) => set({ totalNft }),
  setDrawList: (drawList) => set({ drawList }),
  setSpinNum: (spinNum) => set({ spinNum }),
}));
export interface EventInfoType {
  currentBalance: {
    testStar: number;
    ton: number;
  };
  cumulativeConsumption: {
    testStar: number;
  };
  nft: {
    remainingMints: number;
    currentlyInvited: number;
  };
  mintInfo: {
    id: number;
    name: string;
    description: string;
    metaUrl: string;
    img_url: string;
  };
  drawInfo: {
    spinChance: number;
    consumeStar: number;
    isFirstClaim: number;
  };
}
export interface NftType {
  nftId: number;
  name: string;
  description: string;
  img_url: string;
  amount: number;
}
export interface AirType {
  Id: number;
  pointsAmount: number;
  description: string | null;
  nftId: number;
  airdropType: number;
  createAt: number;
  nftName: string;
  nftUrl: string;
  onClick?: () => void;
}
export interface WorldListType {
  going: WorldItemType[];
  soon: WorldItemType[];
}
export interface WorldItemType {
  project_id: number;
  project_name: string;
  project_tip: string;
  project_ico: string;
  project_content: string;
  project_detail: string;
  project_state: WorldStateType[];
  project_reward: WorldRewordType[];
  project_media: WorldMedialType[];
}
export interface WorldStateType {
  text: string;
  color: string;
}
export interface WorldRewordType {
  amout: number;
  uint: string;
  icon: string;
}
export interface WorldMedialType {
  label: string;
  href: string;
  icon: string;
}
export function useEventInfo() {
  const { setRemainingMints, setCurrentlyInvited, setSpinNum } = useMintData();
  const res = useSWR<EventInfoType>(["/transport/info"]);
  const { data } = res;
  useEffect(() => {
    if (data) {
      setCurrentlyInvited(data?.nft?.currentlyInvited ?? 0);
      setRemainingMints(data?.nft?.remainingMints ?? 0);
      setSpinNum(data?.drawInfo?.spinChance ?? 0);
    }
  }, [data]);
  return res;
}
export function useOwnerNft() {
  const { setTotalNft } = useMintData();
  const res = useSWR<NftType[]>(["/nft/user/own"]);
  const { data } = res;
  useEffect(() => {
    let amout = 0;
    if (data && data?.length) {
      data.map((item) => {
        amout += item.amount;
      });
    }
    setTotalNft(amout);
  }, [data]);
  return res;
}
export function useBalance() {
  const { setStarBalance, setTonBalance } = useMintData();

  const web3 = new Web3("https://rpc.duckchain.io");

  const getBalance = async (smartAddress: string) => {
    if (!smartAddress) return;
    try {
      const starContract = new web3.eth.Contract(abi, testStarAddress);
      const res1: any = await starContract.methods
        .balanceOf(smartAddress)
        .call();
      const res2 = await web3.eth.getBalance(smartAddress);
      setStarBalance(Number(web3.utils.fromWei(res1, "mwei")));
      setTonBalance(Number(web3.utils.fromWei(res2, "ether")));
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  };
  return { getBalance };
}
export function usePrice() {
  return useSWRMutation<boolean, any, string, {}>(
    "/total/price",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}

export function useLocked() {
  return useSWRMutation<boolean, any, string, {}>(
    "/nft/user/nft/freeze",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useAirList() {
  return useSWR<AirType[]>(["/nft/airdrop/records"]);
}
export function useCollectAir() {
  return useSWRMutation<boolean, any, string, { id: number }>(
    "/nft/airdrop/confirm",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useWorldList() {
  return useSWR<WorldListType>(["/partner/list"]);
}
export interface EarnListType {
  balance: string;
  color: string;
  icon: string;
  id: number;
  name: string;
  projectName: string;
  unit: string;
}
export function useEarnList() {
  return useSWR<EarnListType[]>(["/draw/info"]);
}
interface DrawType {
  result: boolean;
  prizes: DrawItemType[];
}
interface DrawItemType {
  assetId: number;
  name: string;
  icon: string;
  amount: number;
  type: string;
  unit: string;
}
export function useDraw() {
  const { setDrawList } = useMintData();
  const { mutate: updataEventInfo } = useEventInfo();
  const { mutate: updataEarnList } = useEarnList();
  const { mutate: updataInfo } = useInfo();
  const { mutate: updataExperience } = useExperienceInfo();
  const res: any = useSWRMutation<boolean, any, string, { size: number }>(
    "/draw/do",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data && data?.prizes?.length > 0) {
      const drawList_new: DrawItemType[] = [];
      data.prizes.map((item: DrawItemType) => {
        drawList_new.push(item);
      });
      setDrawList(drawList_new);
      updataEventInfo();
      updataEarnList();
      updataInfo();
      updataExperience();
    }
  }, [data]);
  return res;
}
