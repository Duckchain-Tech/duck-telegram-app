import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import {
  TaskInfoType,
  useTaskList,
  useTaskInfo,
  useSignIn,
  useTaskParter,
  useTaskOneTime,
  useInteraction,
  useQAITaskList,
  useQAITaskInfo,
} from "./hooks";

import { useCollectAIQ } from "@/sections/Partner/hooks";

import { showSucc, showWarn } from "@/components/Popover/Message";
import { openLink } from "@/utils/share";

import Button from "@/components/Button";
import { Icon } from "@/sections/Icon";
import VerifyDialog from "./VerifyDialog";

// import AdsGram from "@/sections/AdsGram/index";

import ImgSuccess from "./images/success.svg";
import ImgDuckToken from "@/app/assets/images/duck_token.svg";
import ImgTabIcon from "@/app/assets/images/tab_ico.svg";
import ImgAIQ from "@/app/assets/images/aiq.png";

import ImgPoint from "./images/point.svg";
import ImgQuackAi from "./images/quack_ai.png";

interface TaskType extends Omit<TaskInfoType, "taskType"> {
  jobId: string;
  icon?: React.ReactNode;
  done: boolean;
  twitterDaily?: string | any;
  onClick?: () => void;
  questType?: string;
  verifyWord?: string;
  taskDescribe?: string;
  twoVerifyType?: number;
}

export interface TaskBaseType {
  jobId?: string;
  icon_url?: string;
  integral?: number;
  content?: string;
  done?: boolean;
  disabled?: boolean;
  taskId?: number;
  twitterDaily?: number | null;
  className?: string;
  stepVerify?: number;
  verifyWord?: string | null;
  taskDescribe?: string | null;
  twoVerifyType?: number | 0;
  buttonClick: () => void;
}

export function TaskBase(props: TaskBaseType) {
  const {
    jobId,
    content,
    done,
    disabled,
    integral,
    icon_url,
    taskId,
    buttonClick,
    twitterDaily,
    stepVerify,
    verifyWord,
    twoVerifyType,
    taskDescribe,
  } = props;
  const [show, setShow] = useState<boolean>(false);
  return (
    <div
      className={twMerge(
        "flex items-center px-3 py-2.5  rounded-xl bg-[#D4D4D41F]",
        props.className
      )}
    >
      <img src={icon_url} alt="" className="w-9 rounded-full" />
      <div className="ml-4 w-full flex-1 text-sm leading-tigh font-bold ">
        <p className="text-white text-sm leading-none font-medium">
          {content}
          {(twitterDaily != null || twitterDaily != undefined) &&
            ` (${twitterDaily}/3)`}
        </p>
        <Icon
          icon={jobId === "qai" ? ImgAIQ.src : ImgDuckToken.src}
          label={`+${integral}`}
          className="text-[#FFDA00]  text-base mt-1"
          iconClass={jobId === "qai" ? "w-6" : "w-5"}
        />
      </div>
      {done ? (
        <Image src={ImgSuccess} alt="" className="w-10" />
      ) : stepVerify && stepVerify === 2 ? (
        <Button
          colors="secondary"
          className="w-[3.625rem] verify_shadow text-sm p-0 h-7 flex justify-center items-center rounded-lg font-semibold text-[#0D0C00]"
          onClick={() => setShow(true)}
        >
          Verify
        </Button>
      ) : (
        <Button
          size="small"
          loadingClass="w-5"
          className="w-[3.625rem] pb-0.5 h-7 flex justify-center items-center rounded-lg  bg-white"
          disabled={done}
          onClick={buttonClick}
        >
          <span className="font-bold font-[Poppins] text-sm text-black">
            Go
          </span>
        </Button>
      )}
      {twoVerifyType == 2 && verifyWord && stepVerify === 2 && show && (
        <VerifyDialog
          onClick={buttonClick}
          verifyWord={verifyWord}
          taskDescribe={taskDescribe ?? ""}
          show={show}
          onClose={() => setShow(false)}
        />
      )}
    </div>
  );
}
function Twitter(props: TaskType) {
  const { jobId, taskId, action, step, twitterDaily, done, ...other } = props;
  const { trigger: interaction } = useInteraction(
    jobId,
    taskId,
    props?.integral
  );
  const twitterInteraction = async (action: string) => {
    if (Number(twitterDaily) >= 3) return;
    openLink(action);
    await interaction();
  };
  return (
    <TaskBase
      jobId={jobId}
      twitterDaily={twitterDaily ?? 0}
      done={Number(twitterDaily) >= 3}
      questType={props.questType}
      {...other}
      buttonClick={() => twitterInteraction(action)}
    />
  );
}
export function FinalParter(props: TaskType) {
  const {
    jobId,
    taskId,
    action,
    step,
    questType,
    verifyWord,
    twoVerifyType,
    taskDescribe,
    ...other
  } = props;

