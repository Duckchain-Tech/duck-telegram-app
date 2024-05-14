import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import request from "@/utils/request";
export interface BoxCordsType {
  quantity: number;
  obtain: number;
  timestamp: number;
}
export function useOpen() {
  return useSWRMutation<boolean, any, string, { openType: string }>(
    "/box/open",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useBoxCords() {
  return useSWR<BoxCordsType[]>(["/box/open_records"]);
}