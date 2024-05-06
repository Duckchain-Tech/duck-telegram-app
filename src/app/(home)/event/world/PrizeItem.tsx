import { useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { WorldItemType } from "@/hooks/api/useEvent";
import { formatNumber } from "@/utils/formatNum";

import { Token } from "@/sections/Icon";
import WorldDialog from "@/sections/WorldDialog";

import ImgTip from "./images/tip.svg";

import ImgItemBg1 from "./images/item_bg1.svg";
import ImgItemBg2 from "./images/item_bg2.svg";
import ImgItemBg3 from "./images/item_bg3.svg";
import ImgItemBg33 from "./images/item_bg33.svg";

function Bonus({
  className,
  amout,
  uint,
  icon,
}: {
  className?: string;
  amout: number;
  uint: string;
  icon: string;
}) {
  return (
    <div
      className={twMerge(
        "min-w-[6.75rem]  bg-white/10 relative h-[3.75rem] rounded-[0.375rem]",
        className
      )}
    >
      <img src={icon} alt="" className="ml-2" />
      <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center flex-col gap-1">
        <div className="font-bold text-base ">{formatNumber(amout ?? 0)}</div>
        <span className="text-xs leading-[1rem] text-white/60">{uint}</span>
      </div>
    </div>
  );
}
interface PrizeItemType {
  data: WorldItemType;
  isSoon: boolean;
  index: number;
}
export default function PrizeItem(props: PrizeItemType) {
  const { index, isSoon, data } = props;
  const bgList = [
    {
      icon: ImgItemBg1,
      class: "right-[1.875rem] top-[2.25rem]",
    },
    {
      icon: ImgItemBg2,
      class: "right-2.5 top-[1.5rem]",
    },
    {
      icon: !isSoon ? ImgItemBg3 : ImgItemBg33,
      class: !isSoon ? "-left-1 top-8" : "-left-6 top-8",
    },
  ];
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="py-3 rounded-2xl relative  w-full event_bg">
      <Image
        src={bgList[index].icon}
        alt=""
        className={twMerge("absolute", bgList[index].class)}
      />
      <div className="flex px-3 justify-between  items-center mb-4 ">
        <div className="flex justify-start items-center gap-2">
          <Token
            icon={data.project_ico}
            name={data.project_name}
            className="gap-1 text-base"
            iconClass="w-6 rounded-full"
          />
          <Image
            src={ImgTip}
            alt=""
            className="w-5 cursor-pointer relative z-20"
            onClick={() => setOpen(true)}
          />
        </div>
        <div className="flex justify-end items-center gap-1">
          {data?.project_state.map((item, index) => {
            return (
              <span
                key={index}
                className="text-xs leading-[1rem] rounded-[0.375rem] px-2 py-1"
                style={{
                  background: `${item.color}33`,
                  color: item.color,
                }}
              >
                {item.text}
              </span>
            );
          })}
        </div>
      </div>
      <p className="text-xs px-3 leading-[1rem] ">{data?.project_content}</p>
      {!isSoon && (
        <div className="w-full overflow-x-auto mt-3 ">
          <div className="flex cursor-pointer justify-start items-center gap-3 container">
            {data?.project_reward.map((item, index) => {
              return (
                <Bonus
                  key={index}
                  className={twMerge(
                    index === 0 && "ml-3",
                    index === data?.project_reward.length && "mr-3"
                  )}
                  {...item}
                />
              );
            })}
          </div>
        </div>
      )}
      <WorldDialog open={open} onClose={() => setOpen(false)} data={data} />
    </div>
  );
}
export function PrizeItemSkeleton() {
  return (
    <div className="p-3 mx-6 rounded-2xl relative  event_bg">
      <div className="flex justify-between items-center mb-4">
        <div className="flex justify-start">
          <div className="w-5 h-5 rounded-full bg-white/10 animate-pulse" />
          <div className="w-20 h-5 ml-1 mr-2 rounded bg-white/10 animate-pulse" />
          <div className="w-5 h-5 rounded-full bg-white/10 animate-pulse" />
        </div>
        <div className="flex justify-end items-center gap-1">
          <div className="w-12 h-6 rounded bg-white/10 animate-pulse" />
          <div className="w-12 h-6 rounded bg-white/10 animate-pulse" />
        </div>
      </div>
      <div className="w-full h-3 mb-2 rounded bg-white/10 animate-pulse" />
      <div className="w-full h-3 mb-3 rounded bg-white/10 animate-pulse" />
      <div className="flex justify-start gap-3 items-center">
        {Array.from({ length: 2 }, (_, i) => {
          return (
            <div
              key={i}
              className="w-[6.75rem] h-[3.75rem] rounded-[0.375rem] bg-white/10 animate-pulse"
            />
          );
        })}
      </div>
    </div>
  );
}
