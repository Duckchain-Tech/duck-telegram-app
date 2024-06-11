import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import request from "@/utils/request";
export interface RanktType {
  total: number;
  top: RankItemType[];
}
interface RankItemType {
  id: number;
  icon: string;
  userName: string;
  totalAmount: string;
}
export function useRank() {
  return useSWR<RanktType>(["/transport/star/deposit/friend/top"]);
}
