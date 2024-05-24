import { useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

import { useEarnList, EarnListType } from "@/hooks/api/useEvent";

import { Token } from "@/sections/Icon";

import ImgDuck from "../images/duck.svg";

import ImgMore from "../images/more_task.svg";
import ImgNoEarn from "../images/noEarn.svg";

function NoEarn() {
  return (
    <div className="w-full flex  items-center justify-center ">
      <Image src={ImgNoEarn} alt="" className="w-10" />
      <p className="text-xs leading-[1.25rem] text-white/40">
        Spin now to eam rewards!
      </p>
    </div>
  );
}
function EarnSkeleton() {
  return (
    <div className="overflow-hidden">
      <div className="flex justify-start items-center px-6 gap-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="min-w-[7.5rem] h-[3.75rem] bg-white/10 animate-pulse rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}

function EarnItem(props: EarnListType) {
  const { balance, color, icon, id, name, projectName, unit } = props;
  return (
    <div
      className={twMerge("min-w-[7.5rem] h-[3.75rem] p-2 rounded-lg")}
      style={{
        background: `${color}33`,
      }}
    >
      <Token
        icon={icon}
        name={projectName}
        className="font-medium gap-1 text-xs leading-tight"
        iconClass="w-5"
      />
      <div className="flex justify-start mt-0.5 leading-[1.375rem] items-center gap-1 ml-1">
        <span
          className={`text-[1.125rem] font-semibold text-[${color}]`}
          style={{
            color: color,
          }}
        >
          {balance}
        </span>
        <span className="text-xs font-medium text-white/60">{unit}</span>
      </div>
    </div>
  );
}
