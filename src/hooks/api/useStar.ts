import useSWR from "swr";
import useSWRMutation from "swr/mutation";

import { useInfo } from "./useInfo";

import request from "@/utils/request";

interface RecordsType {
  totalStar: number;
  records: RecordType[];
}

interface RecordType {
  id: number;
  amount: number;
  transactionStatus: string;
  transportStatus: number;
  createAt: number;
  isDraw: number;
  walletType: number;
  tonAmount: number;
  transportWallet: string;
  walletIcon: string;
  hash: string | null;
}
export function useStarPayment() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { type: number; walletType: number; walletAddress: string }
  >(
    "/transport/star/payment",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}

export function useTransportTotal() {
  return useSWR<number>(["/transport/star/cors/total"]);
}
export function useStarList() {
  return useSWR<number[]>(["/transport/star/list"]);
}
export function useStarRecords() {
  return useSWR<RecordsType>(["/transport/star/records"]);
}
