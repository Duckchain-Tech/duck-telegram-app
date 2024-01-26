import { useEffect } from "react";
import { create } from "zustand";

import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import request from "@/utils/request";

import { useQuackData } from "@/hooks/api/useInfo";
import useExperienceInfo from "@/hooks/api/useExperience";

import { useInfo } from "@/hooks/api/useInfo";

import { showSucc } from "@/components/Popover/Message";

import { openLink } from "@/utils/share";

export interface UserInfoType {
  walletAddress: string;
  inviteCode: string;
  inviteCount: number;
}

export type ProgressType = 0 | 1 | 2;

export type TaskType =
  | "check"
  | "connetion_wallet"
  | "join_tg_group"
  | "follow_youtube"
  | "follow_twitter"
  | "connect_twitter"
  | "share_twitter"
  | "join_dc_group"
  | "daily_check_in"
  | "twitter_interaction"
  | "despite-star"
  | "like_comment_twitter"
  | "aiq_random";

export const useFinally = create<{
  isOneTimeFinally: number;
  isPartnerFinally: number;
  isOkxFinlly: boolean;

  setIsOneTimeFinally: (isOneTimeFinally: number) => void;
  setIsPartnerFinally: (isPartnerFinally: number) => void;
  setIsOkxFinally: (isOkxFinlly: boolean) => void;
}>((set) => ({
  isOneTimeFinally: 0,
  isPartnerFinally: 0,
  isOkxFinlly: false,

  setIsOneTimeFinally: (isOneTimeFinally) => set({ isOneTimeFinally }),
  setIsPartnerFinally: (isPartnerFinally) => set({ isPartnerFinally }),
  setIsOkxFinally: (isOkxFinlly) => set({ isOkxFinlly }),
}));
export interface TaskInfoType {
  taskId: number;
  taskType: TaskType;
  step: number;
  content: string;
  action: string;
  taskList: string;
  icon_url: string;
  integral: number;
  twitterDaily?: number;
  type?: number;
}
export interface TaskInfoList {
  daily: TaskInfoType[];
  oneTime: TaskInfoType[];
  partner: TaskInfoType[];
  social_media: TaskInfoType[];
}
export interface TaskProssList {
  socialMedia: number[];
  daily: number[];
  oneTime: number[];
  partner: number[];
  total: number;
  twitterDaily: string;
  oneTimeIsFinished: number;
  partnerIsFinished: number;
}

function windowListener(
  url: string,

  callback: () => Promise<any>
) {
  return new Promise<boolean>((reslove, reject) => {
    const childWindow = openLink(url);

    const listener = async (event: MessageEvent<any>) => {
      // if (event.source === childWindow) {
      // childWindow?.close();
      window.removeEventListener("message", listener);

      if (event.data === "success") {
        await callback();
        reslove(true);
        return;
      }

      // showTips(event.data);

      reject(false);
      // }
    };

    window.addEventListener("message", listener);
  });
}

function progressLoop(
  url: string,
  loop: () => Promise<any>,
  callback: (data: any) => boolean,
  tasktype?: string
) {
  openLink(url);
  return new Promise<boolean>((reslove, reject) => {
    async function check() {
      const res = await loop();
      if (callback(res.progress)) {
        reslove(true);
        return;
      }

      setTimeout(() => {
        check();
      }, 3000);
    }

    check();
  });
}

export function useUserInfo(jobId: string) {
  return useSWR<UserInfoType>(["/user/info", { body: { jobId } }]);
}

export function useTaskConnectTwitter(jobId: string) {
  const { mutate } = useTaskInfo();

  return useSWRMutation<boolean, any, string>(
    "/twitter/oauth_url",
    async (url) => {
      const res = await request<{ authUrl: string }>(url);

      if (res) return windowListener(res.authUrl, mutate);

      return res;
    }
  );
}

export function useTaskConnectTelegram(jobId: string, step: number) {
  const { mutate } = useTaskInfo();

  return useSWRMutation<boolean, any, string>(
    "/bot/connect_tg_bot_url",
    async (url) => {
      const res = await request<{ url: string }>(url);

      if (res) {
        return progressLoop(res.url, mutate, (res) => res[step - 1] === 2);
      }

      return false;
    }
  );
}

export function useTaskJoinTelegram(
  jobId: string,
  step: number,
  action: string,
  integral?: number
) {
  const { mutate } = useTaskInfo();
  return () => progressLoop(action, mutate, (res) => res[step - 1] === 1, "tg");
}

export function useTaskConnectDiscord(jobId: string, step: number) {
  const { mutate } = useTaskInfo();

  return useSWRMutation<boolean, any, string>(
    "/discord/oauth_url",
    async (url) => {
      const res = await request<{ authUrl: string }>(url);

      if (res) return windowListener(res.authUrl, mutate);

      return res;
    }
  );
}

export function useTaskJoinDiscord(
  jobId: string,
  step: number,
  action: string
) {
  const { mutate } = useTaskInfo();

  return () =>
    progressLoop(action, mutate, (res) => res.progress[step - 1] === 3);
}

export function useTaskFollowTwitter(
  jobId: string,
  taskId: number,
  action: string,
  integral?: number
) {
  const { mutate } = useTaskInfo();
  const { mutate: updataExperience } = useExperienceInfo();

  return useSWRMutation<boolean, any, string>(
    "/task/follow_twitter",
    async (url) => {
      openLink(action);
      const res = await request<boolean>(url, { body: { taskId } });

      if (res) {
        showSucc(`DUCK +${integral}`, 2000, "duck");
        await mutate();
        await updataExperience();
      }

      return res;
    }
  );
}

export function useTaskShareTwitter(
  jobId: string,
  taskId: number,
  action: string
) {
  const { mutate } = useTaskInfo();

  return useSWRMutation<boolean, any, string>(
    "/task/share_twitter",
    async (url) => {
      openLink(action);
      const res = await request<boolean>(url, { body: { taskId } });

      if (res) await mutate();

      return res;
    }
  );
}

export function useTaskLikeCommentTwitter(
  jobId: string,
  taskId: number,
  action: string
) {
  const { mutate } = useTaskInfo();

  return useSWRMutation<boolean, any, string>(
    "/social_task/like_comment_twitter",
    async (url) => {
      openLink(action);
      const res = await request<boolean>(url, { body: { taskId } });

      if (res) await mutate();

      return res;
    }
  );
}

export function useTaskList() {
  return useSWR<TaskInfoList>(["/task/task_list"], {
    dedupingInterval: 3600,
  });
}
export function useTaskInfo() {
  const { setDecibel } = useQuackData();
  const { setIsOneTimeFinally, setIsPartnerFinally } = useFinally();
  const { data, ...other } = useSWR<TaskProssList>(["/task/task_info"]);
  useEffect(() => {
    if (data) {
      setDecibel(data.total);
      setIsOneTimeFinally(data?.oneTimeIsFinished);
      setIsPartnerFinally(data?.partnerIsFinished);
    }
  }, [data]);
  return { data, ...other };
}
export function useCheckWallet() {
  return useSWRMutation<boolean, any, string, { address: string }>(
    "/user/ton/wallet/isbind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}
export function useBindWallet(
  jobId: string,
  address: string,
  integral?: number
) {
  const { mutate } = useTaskInfo();
  const { mutate: updataExperience } = useExperienceInfo();

  return useSWRMutation<boolean, any, string>(
    "/user/ton/wallet/bind",
    async (url) => {
      const res = await request<boolean>(url, { body: { address } });

      if (res) {
        showSucc(`DUCK +${integral}`, 2000, "duck");
        await mutate();
        await updataExperience();
      }

      return res;
    }
  );
}
export function useSignIn(jobId: string) {
  const { mutate } = useTaskInfo();
  const { mutate: updataExperience } = useExperienceInfo();
  return useSWRMutation<boolean, any, string>("/task/sign_in", async (url) => {
    const res = await request<boolean>(url, { body: {} });

    if (res) {
      await mutate();
      await updataExperience();
    }

    return res;
  });
}
export function useInteraction(
  jobId: string,
  taskId: number,
  integral: number
) {
  const { mutate } = useInfo();
  const { mutate: qaiTaskList } = useQAITaskList();
  const { mutate: qaiTaskInfo } = useQAITaskInfo();

  return useSWRMutation<boolean, any, string>(
    "/property/qai/task/mul",
    async (url) => {
      const res = await request<boolean>(url, { body: { taskId: taskId } });

      if (res) {
        showSucc(`AIQ +${integral}`, 2000, "AIQ");
        await qaiTaskList();
        await qaiTaskInfo();
        await mutate();
      }

      return res;
    }
  );
}
interface RecordsType {
  id: number;
  task_id: number;
  integral_id: number;
  integral: number;
  content: string;
}
export function useDailyRecords() {
  return useSWR<RecordsType[]>(["/task/records"]);
}
export function useTaskParter(jobId: string, taskId: number, integral: number) {
  const { mutate } = useTaskInfo();
  const { mutate: updataExperience } = useExperienceInfo();
  return useSWRMutation<boolean, any, string>("/task/partner", async (url) => {
    const res = await request<boolean>(url, { body: { taskId: taskId } });
    if (res) {
      showSucc(`DUCK +${integral}`, 2000, "duck");
      await mutate();
      await updataExperience();
    }
    return res;
  });
}
export function useTaskOneTime(
  jobId: string,
  taskId: number,
  integral: number
) {
  const { mutate } = useTaskInfo();
  const { mutate: updataExperience } = useExperienceInfo();
  return useSWRMutation<boolean, any, string>("/task/onetime", async (url) => {
    const res = await request<boolean>(url, { body: { taskId: taskId } });
    if (res) {
      showSucc(`DUCK +${integral}`, 2000, "duck");
      await mutate();
      await updataExperience();
    }
    return res;
  });
}
export function useOkxBind() {
  const { mutate: updataExperience } = useExperienceInfo();
  const res = useSWRMutation<boolean, any, string, { wallet: string }>(
    "/transport/wallet/okx/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      updataExperience();
    }
  }, [data]);
  return res;
}
export function useOkxIsBind() {
  return useSWR<string>(["/transport/wallet/okx"]);
}
export function useTomoBind() {
  const { mutate: updataExperience } = useExperienceInfo();
  const res = useSWRMutation<boolean, any, string, { wallet: string }>(
    "/transport/wallet/tomo/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      updataExperience();
    }
  }, [data]);
  return res;
}
export function useTomoIsBind() {
  return useSWR<string>(["/transport/wallet/tomo"]);
}
export function useBitgetBind() {
  const { mutate: updataExperience } = useExperienceInfo();
  const res = useSWRMutation<boolean, any, string, { wallet: string }>(
    "/transport/wallet/bitget/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      updataExperience();
    }
  }, [data]);
  return res;
}
export function useBitgetIsBind() {
  return useSWR<string>(["/transport/wallet/bitget"]);
}
export function useSafepalBind() {
  const { mutate: updataExperience } = useExperienceInfo();
  const res = useSWRMutation<boolean, any, string, { wallet: string }>(
    "/transport/wallet/safepal/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      updataExperience();
    }
  }, [data]);
  return res;
}
export function useSafepalIsBind() {
  return useSWR<string>(["/transport/wallet/safepal"]);
}
export function useBinanceBind() {
  const { mutate: updataExperience } = useExperienceInfo();
  const res = useSWRMutation<boolean, any, string, { wallet: string }>(
    "/transport/wallet/binance/bind",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      updataExperience();
    }
  }, [data]);
  return res;
}
export function useBinanceIsBind() {
  return useSWR<string>(["/transport/wallet/binance"]);
}
export function useCollecttion() {
  const { mutate: updataExperience } = useExperienceInfo();
  const res = useSWRMutation<
    boolean,
    any,
    string,
    { taskId: string; walletAddress: string }
  >(
    "/task/wallet/collection",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
  const { data } = res;
  useEffect(() => {
    if (data) {
      updataExperience();
    }
  }, [data]);
  return res;
}
export function useIsfinished(taskId: string) {
  return useSWR<number>([
    `/task/wallet/collection/isfinished?taskId=${taskId}`,
  ]);
}

export function usePartnerOkxBind() {
  return useSWRMutation<boolean, any, string, { wallet: string }>(
    "/task/wallet/collection/okx",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}

export function usePartnerOkxIsBind() {
  const { setIsOkxFinally } = useFinally();
  const res = useSWR<number>(["/task/wallet/collection/okx/isfinished"]);
  const { data } = res;
  useEffect(() => {
    if (data) {
      setIsOkxFinally(data === 2);
    }
  }, [data]);
  return res;
}
export interface EventListType {
  action: string;
  amount: number;
  content: string;
  createAt: number;
  id: number;
  projectIconUrl: string;
  rewardIconUrl: string;
  step: number;
  isOpen: number;
}
export function useEventTaskList() {
  return useSWR<EventListType[]>([`/property/event/list`]);
}
export function useEventTaskInfo() {
  return useSWR<number[]>([`/property/event/info`]);
}
export function useEventDaily() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { taskId: number; walletType: number; walletAddress: string }
  >(
    "/property/event/daily/singIn",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}

export function useEventOneTime() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { taskId: number; walletType: number; walletAddress: string }
  >(
    "/property/event/onetime",
    async (url, options) => await request<boolean>(url, { body: options.arg })
  );
}

interface QAITaskListType {
  qaiMulTime: TaskInfoType[];
  qaiOneTime: TaskInfoType[];
}
export function useQAITaskList() {
  return useSWR<QAITaskListType>([`/property/qai/task/list`]);
}
interface QAITaskInfoType {
  qaiMulFinishedNum: string;
  qaiOneTimeTaskIds: number[];
}
export function useQAITaskInfo() {
  return useSWR<QAITaskInfoType>([`/property/qai/task/info`]);
}
