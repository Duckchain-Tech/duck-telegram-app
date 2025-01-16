import { useEffect } from "react";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import request from "@/utils/request";

import { useTransportTotal } from "@/hooks/api/useStar";

interface TestInfoType {
  noRewardTestStarTotal: number;
}
export function useTestInfo() {
  return useSWR<TestInfoType>(["/transport/testStar/deposit/info"]);
}
export function useTestCollect() {
  const { mutate: updataInfo } = useTestInfo();
  const { mutate: updataTotal } = useTransportTotal();
  const res = useSWRMutation<
    boolean,
    any,
    string,
    { walletType: number; walletAddress: string }
  >(
    "/transport/testStar/deposit/mainnet",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      updataInfo();
      updataTotal();
    }
  }, [data]);
  return res;
}
