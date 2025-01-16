import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import request from "@/utils/request";

export function useQuackAiInfo() {
  return useSWR<{
    address: string;
    qai: number;
    isEnd: boolean;
  }>(["/quackAi/bindAddress/info"]);
}

export function useBindUpdataAddress() {
  return useSWRMutation<boolean, any, string, { address: string }>(
    "/quackAi/bindAddress",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
