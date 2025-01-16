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
export const defautIso = {
  logo: "",
  iso_id: 0,
  name: "",
  state: 2,
  information: "",
  content: "",
  symbol: "",
  is_total_tickets: 0,
  refund_policy: "",
  reward_amount: 0,
  ticket_price: 0,
  total_tickets: 0,
  winners: 0,
  star_total: 0,
  star_progress: 0,
  start_time: 0,
  end_time: 0,
  social_media: [],
  task: [],
  star_list: [],
};
export function useIsoList() {
  return useSWR<IsoItemtype[]>(["/iso/list"]);
}
export function useIsoStarProgress() {
  const { setStarProgress } = useIso();

  const res: any = useSWRMutation<boolean, any, string, { isoId: number }>(
    "/iso/star/progress",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );

  const { data } = res;
  useEffect(() => {
    setStarProgress(0);
    if (data) {
      setStarProgress(data);
    }
  }, [data]);
  return res;
}
export function useIsoReword() {
  const { setReword } = useIso();
  const res: any = useSWRMutation<
    boolean,
    any,
    string,
    { isoId: number; walletAddress: string }
  >(
    "/iso/reward/refund",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;

  useEffect(() => {
    if (data) {
      setReword(data);
    }
  }, [data]);

  return res;
}
export function useConsumed() {
  const { setConsumer } = useIso();
  const res: any = useSWRMutation<
    boolean,
    any,
    string,
    { isoId: number; walletAddress: string }
  >(
    "/iso/consumed/star",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      setConsumer(data);
    }
  }, [data]);

  return res;
}
export function useCollectIso() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { isoId: number; walletAddress: string; walletType: number }
  >(
    "/iso/reward/collect",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
const transformData = (data: any): IsoRewordItemType[] => {
  const result: IsoRewordItemType[] = [];
  for (const id in data) {
    if (data.hasOwnProperty(id)) {
      const { project_name, refund_policy, state, ...addressData } = data[id];
      const list = Object.keys(addressData).map((address) => ({
        address,
        ...addressData[address],
      }));
      result.push({
        id: parseInt(id),
        project_name,
        refund_policy,
        list,
        state,
      });
    }
  }
  return result.reverse();
};
export function useIReword() {
  const { setIsoReword } = useIso();
  const res: any = useSWR<IsoItemtype[]>(["/iso/purchase/record"]);
  const { data } = res;
  useEffect(() => {
    if (data) {
      const transformedData = transformData(data);
      setIsoReword(transformedData);
    }
  }, [data]);
  return res;
}
