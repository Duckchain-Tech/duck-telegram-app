import { useEffect } from "react";
import useSWRMutation from "swr/mutation";
import useSWR from "swr";
import request from "@/utils/request";

import { useEventInfo } from "@/hooks/api/useEvent";
import { useInfo } from "@/hooks/api/useInfo";
import { useQAITaskInfo } from "@/app/(home)/quests/task/hooks";

import { showSucc } from "@/components/Popover/Message";

export function useCollect() {
  return useSWRMutation<boolean, any, string, { taskId: 1 }>(
    "/property/daily/finish",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useEgg() {
  return useSWR<number>(["/property/daily/isfinish?taskId=1"]);
}
export function useTomarket() {
  return useSWR<number>(["/property/onetime/isfinished?taskId=3"]);
}
export function useMemeFi() {
  return useSWR<number>(["/property/onetime/isfinished?taskId=4"]);
}
export function useCexiopowertap() {
  return useSWR<number>(["/property/onetime/isfinished?taskId=5"]);
}
export function useCollectAIQ(taskId: number, integral: number) {
  const { mutate } = useInfo();
  const { mutate: AIQMuate } = useQAITaskInfo();
  return useSWRMutation<boolean, any, string>(
    "/property/onetime/finished",
    async (url) => {
      const res = await request<boolean>(url, { body: { taskId: taskId } });
      if (res) {
        showSucc(`AIQ +${integral}`, 2000, "AIQ");
        await mutate();
        await AIQMuate();
      }
      return res;
    }
  );
}
export function usePaw() {
  return useSWR<number>(["/property/onetime/drawSpain/isdraw"]);
}
export function useCollectPaw() {
  const { mutate } = useEventInfo();

  const res = useSWRMutation<boolean, any, string, {}>(
    "/property/onetime/drawSpain",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      mutate();
    }
  }, [data]);
  return res;
}
