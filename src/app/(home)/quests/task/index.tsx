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

  const { trigger: parter } = useTaskParter(jobId, taskId, props?.integral);
  const { trigger: oneTime } = useTaskOneTime(jobId, taskId, props?.integral);
  const { trigger: getQai } = useCollectAIQ(taskId, props?.integral);

  const [stepVerify, setStepVerify] = useState<number>(1);
  const [stepTwo, setStepTwo] = useState<number>(1);

  const parterAction = async () => {
    if (stepVerify !== 2) {
      openLink(action);
    }
    if (twoVerifyType === 0) {
      if (jobId === "qai") {
        await getQai();
      } else {
        if (questType === "Social") {
          await oneTime();
        } else {
          await parter();
        }
      }
    } else if (twoVerifyType === 1) {
      if (stepTwo === 1) {
        await new Promise<void>((resolve, reject) => {
          setTimeout(() => {
            showWarn("Task not accepted");
            setStepTwo(2);
            resolve();
          }, 10000);
        });
      } else {
        if (jobId === "qai") {
          await getQai();
        } else {
          if (questType === "Social") {
            await oneTime();
          } else {
            await parter();
          }
        }
      }
    } else {
      if (stepVerify === 1 && verifyWord) {
        setStepVerify(2);
      } else {
        if (jobId === "qai") {
          await getQai();
        } else {
          if (questType === "Social") {
            await oneTime();
          } else {
            await parter();
          }
        }
      }
    }
  };
  return (
    <TaskBase
      jobId={jobId}
      className={twMerge(props.done && "hidden")}
      verifyWord={verifyWord}
      taskDescribe={taskDescribe}
      twoVerifyType={twoVerifyType}
      {...other}
      stepVerify={stepVerify}
      buttonClick={parterAction}
    />
  );
}

function DailyTask(props: {
  jobId: string;
  data: TaskInfoType[];
  progress?: number[];
  twitterDaily?: string | null;
  questType?: string;
  className?: string;
}) {
  const { jobId, data, progress, twitterDaily, className } = props;
  const { trigger: sign } = useSignIn(jobId);
  const router = useRouter();

  const signVoid = async () => {
    const res = await sign();
    if (res) {
      showSucc("Check-in successful");
    }
  };

  return (
    <div className={twMerge("grid gap-2", className)}>
      {data.map((item) => {
        if (!item) return;
        const { taskType, ...other } = item;

        const _props = {
          ...other,
          jobId,
          taskType: taskType,
          progress: progress,
          done: progress?.includes(item.taskId) ? true : false,
        };

        let child = null;
        if (taskType === "despite-star") {
          child = (
            <TaskBase
              className={twMerge(
                _props.done && item.taskId === 138 ? "hidden" : ""
              )}
              {..._props}
              buttonClick={() => router.push("/star")}
              key={item.action}
            />
          );
        } else if (taskType === "daily_check_in") {
          child = (
            <TaskBase
              {..._props}
              buttonClick={() => signVoid()}
              key={item.action}
            />
          );
        } else if (taskType === "aiq_random") {
          child = (
            <Twitter
              {..._props}
              done={false}
              key={item.action}
              questType={props.questType}
              twitterDaily={twitterDaily}
            />
          );
        } else {
          child = (
            <FinalParter
              {..._props}
              key={item.action}
              questType={props.questType}
            />
          );
        }
        return <React.Fragment key={other.taskId}>{child}</React.Fragment>;
      })}
    </div>
  );
}

function TsakSkeleton(props: { className?: string }) {
  return (
    <div
      className={twMerge(
        "box-border flex rounded-xl h-[3.875rem] bg-[#D4D4D41F] w-full items-center justify-between px-5",
        props.className
      )}
    >
      <div className="flex items-center justify-start">
        <div className="h-9 w-9 animate-pulse rounded-full bg-white/10"></div>
        <div className="flex justify-center  flex-col gap-1">
          <p className="ml-3 h-3.5 w-32 animate-pulse rounded bg-white/10"></p>
          <p className="ml-3 h-4 w-20 animate-pulse rounded bg-white/10"></p>
        </div>
      </div>
      <div className="h-7 w-10 animate-pulse rounded bg-white/10"></div>
    </div>
  );
}
export function Sketeton({ className }: { className?: string }) {
  return (
    <div
      className={twMerge(
        "bg-black px-0 z-20  flex-grow pb-24 overflow-hidden rounded-tl-2xl rounded-tr-2xl",
        className
      )}
    >
      <div className="flex flex-col gap-2">
        {Array.from({ length: 4 }, (_, i) => (
          <TsakSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

function TaskTap({
  tab,
  onClick,
}: {
  tab: string;
  onClick: (name: string) => void;
}) {
  const taskTapList = {
    socialMedia: ["Task"],
    Daily: ["Daily", "Social", "Academy"],
    // Daily: ["AIQ", "Daily", "Social", "Academy"],
  };
  return (
    <div className="text-white flex  justify-around items-center mb-4 w-full">
      {taskTapList["Daily"].map((item, index) => {
        return (
          <div
            key={index}
            className={twMerge(
              "py-1.5 relative  font-bold font-[EXO2] cursor-pointer",
              tab === item &&
                "border-b-[2px] font-extrabold  border-[#FFDA00] text-[#FFDA00]"
            )}
            onClick={() => {
              onClick(item);
            }}
          >
            {item === "AIQ" && (
              <Image
                src={ImgTabIcon}
                alt=""
                className="absolute  top-0 -right-3 w-4 animate-event_scalc"
              />
            )}
            {(item === "Social" || item === "Academy") && (
              <div className="w-2 h-2 rounded-full bg-[#FC2602] absolute top-1.5 -right-2" />
            )}

            {item}
          </div>
        );
      })}
    </div>
  );
}

const TASK_JOB_ID = "social_media";
const TASK_JOB_ID_daily = "daily";
const TASK_JOB_ID_partner = "partner";
const TASK_JOB_ID_QAI = "qai";

export default function Task() {
  const [tab, setTab] = useState<string>("Daily");
  const { data: taskList } = useTaskList();
  const { data: taskinfo } = useTaskInfo();

  const router = useRouter();

  const { data: qaiTaskList } = useQAITaskList();
  const { data: qaiTaskInfo } = useQAITaskInfo();

  return (
    <div className="bg-black p-4 pt-2.5 z-20  flex-grow pb-28 overflow-hidden  ">
      <TaskTap tab={tab} onClick={(name: string) => setTab(name)} />

      {tab === "Daily" &&
        (!taskinfo?.daily || !taskList?.daily ? (
          <Sketeton />
        ) : (
          <>
            {/* <AdsGram
              label="Watch AdsGram"
              integral={"400"}
              ico={ImgSuccess}
              taskId={"2"}
              className="mb-2"
            /> */}
            <DailyTask
              jobId={TASK_JOB_ID_daily}
              data={taskList.daily}
              progress={taskinfo?.daily}
              twitterDaily={taskinfo?.twitterDaily ?? 0}
              questType="Daily"
            />
          </>
        ))}
      {tab === "Social" &&
        (!taskinfo?.oneTime || !taskList?.oneTime ? (
          <Sketeton />
        ) : (
          <DailyTask
            jobId={TASK_JOB_ID_daily}
            data={taskList.oneTime}
            progress={taskinfo?.oneTime}
            questType="Social"
          />
        ))}
      {tab === "Academy" &&
        (!taskList?.partner || !taskinfo?.partner ? (
          <Sketeton />
        ) : (
          <DailyTask
            jobId={TASK_JOB_ID_partner}
            data={taskList.partner}
            progress={taskinfo?.partner}
            questType="Academy"
          />
        ))}
      {tab === "AIQ" &&
        (!qaiTaskList?.qaiOneTime || !qaiTaskInfo?.qaiOneTimeTaskIds ? (
          <Sketeton />
        ) : (
          <>
            <div
              className="flex cursor-pointer justify-between items-center bg-[#FFDA0033] border border-[#FFDA00B2] rounded-lg gap-3.5 mb-3.5 px-2"
              onClick={() => router.push("/quack-ai")}
            >
              <Image src={ImgQuackAi} alt="" className="pt-0.5 pb-2 w-14 " />
              <div className="flex justify-between items-center flex-grow">
                <div className="text-white text-base leading-tight">
                  <p className="font-bold">Register Your Address</p>
                  <p className="text-xs leading-normal opacity-60">
                    Deadline: Aug 27, 12:00 PM UTC
                  </p>
                </div>
                <Image src={ImgPoint} alt="" />
              </div>
            </div>
            {/* <DailyTask
              jobId={TASK_JOB_ID_QAI}
              data={qaiTaskList?.qaiMulTime}
              twitterDaily={qaiTaskInfo?.qaiMulFinishedNum ?? 0}
              progress={[]}
              questType="AIQ"
              className="mb-2"
            /> */}
            <DailyTask
              jobId={TASK_JOB_ID_QAI}
              data={qaiTaskList?.qaiOneTime}
              progress={qaiTaskInfo?.qaiOneTimeTaskIds}
              questType="AIQ"
            />
          </>
        ))}
    </div>
  );
}
