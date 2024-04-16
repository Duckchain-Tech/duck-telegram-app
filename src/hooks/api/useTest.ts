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
