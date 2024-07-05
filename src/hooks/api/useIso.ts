import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import { create } from "zustand";
import request from "@/utils/request";
import { useEffect } from "react";

export const useIso = create<{
  selectStar: number;
  isLimit: boolean;
  starProgress: number;
  reword: IsoRewordType;
  consumer: number;
  isoReword: IsoRewordItemType[];
  isTicket: boolean;
  setSelectStar: (selectStar: number) => void;
  setIsLimit: (isLimit: boolean) => void;
  setStarProgress: (starProgress: number) => void;
  setConsumer: (consumer: number) => void;
  setReword: (starProgress: IsoRewordType) => void;
  setIsoReword: (isoReword: IsoRewordItemType[]) => void;
  setIsTicket: (isTicket: boolean) => void;
}>((set) => ({
  selectStar: 0,
  isLimit: false,
  starProgress: 0,
  consumer: 0,
  reword: {
    reward: {
      total: 0,
      symbol: "",
    },
    refund: { total: 0 },
    is_claim: 0,
    refund_status: 0,
  },
  isoReword: [],
  isTicket: false,
  setSelectStar: (selectStar) => set({ selectStar }),
  setIsLimit: (isLimit) => set({ isLimit }),
  setStarProgress: (starProgress) => set({ starProgress }),
  setConsumer: (consumer) => set({ consumer }),
  setReword: (reword) => set({ reword }),
  setIsoReword: (isoReword) => set({ isoReword }),
  setIsTicket: (isTicket) => set({ isTicket }),
}));
interface IsoRewordType {
  reward: {
    total: number;
    symbol: string;
  };
  refund: {
    total: number;
  };
  is_claim: number;
  refund_status: number;
}
export interface IsoRewordItemType {
  id: number;
  project_name: string;
  refund_policy: number; //0,"Won: No Refund, Lost: Refund",1,"All Refund"
  list: IsoRewordItem[];
  state: number;
}
interface IsoRewordItem {
  address: string;
  total_amount: number;
  won_tickets: number;
  total_credited_tickets: number;
  refund_status: number;
  is_claim: number;
}
export interface IsoItemtype {
  logo: string; //项目logo
  iso_id: number; //iso id
  name: string; //项目名称
  state: number; //状态
  is_total_tickets: number;
  information: string; //简介
  content: string; // 详细内容
  symbol: string; //奖励 token
  refund_policy: string; //退款协议
  reward_amount: number; //奖池总数
  ticket_price: number; //票单价
  total_tickets: number; //总票数
  winners: number; //中奖数量
  star_total: number; //已经收取的star 数量
  star_progress: number; //预计star 总数
  start_time: number; //开始时间
  end_time: number; //结束时间
  social_media: socialType[];
  task: taskType[];
  star_list: number[];
}
interface socialType {
  icon: string;
  href: string;
}
interface taskType {
  icon: string;
  content: string;
  isVerify: boolean;
}
export function useIsoPayStar() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { walletType: number; walletAddress: string; amount: number }
  >(
    "/iso/polishing/star",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
