import useSWRMutation from "swr/mutation";
import request from "@/utils/request";
export function useUpAddress() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { newWallet: string; walletType: number }
  >(
    "/user/wallet/update",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
