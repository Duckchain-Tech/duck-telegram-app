"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { twMerge } from "tailwind-merge";

import {
  useEcosystem,
  useHome,
  listThType,
  EcosystemItemData,
} from "@/hooks/api/useHome";

import { Icon } from "@/sections/Icon";
import WorldDialog from "@/sections/WorldDialog";

import { openLink } from "@/utils/share";

import ImgEcosystemBg from "./images/ecosystem_bg.png";
import ImgSoon from "./images/soon.png";

function EcosystemSoon() {
  return (
    <div className="flex justify-center items-center flex-col mt-8 gap-2">
      <Image src={ImgSoon} alt="" className="w-[6.625rem] select-none" />
      <p className="font-medium text-white/60">Coming soon...</p>
    </div>
  );
}
function EcosystemHeader({
  listTh,
  currentTip,
  onClick,
}: {
  listTh: listThType[];
  currentTip: string;
  onClick: (tip: string) => void;
}) {
  return (
    <div className="flex justify-start container items-center gap-2 overflow-hidden overflow-x-auto">
      {!listTh || listTh.length === 0
        ? Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className={twMerge(
                "h-10 min-w-[5.625rem] bg-white/10 animate-pulse rounded-xl",
                i == 0 && "ml-4",
                i == listTh.length - 1 && "mr-4"
              )}
            />
          ))
        : listTh.map((item: listThType, index: number) => {
            return (
              <Icon
                key={index}
                icon={item.ico}
                label={item.label}
                iconClass="w-[1.125rem]"
                className={twMerge(
                  "border justify-center text-white/60 border-white/10 rounded-xl h-10  px-5 py-3 cursor-pointer",
                  currentTip === item.label &&
                    "bg-[#FFDA00] text-black font-bold",
                  index == 0 && "ml-4",
                  index == listTh.length - 1 && "mr-4"
                )}
                onClick={() => onClick(item.label)}
              />
            );
          })}
    </div>
  );
}
function EcosystemSkeleton() {
  return (
    <div className="home_item w-full rounded-xl flex justify-between items-center gap-2 p-3">
      <div className="flex justify-start gap-2 items-start">
        <div className="w-7 h-7 rounded-full bg-white/10 animate-pulse" />
        <div className="flex flex-col gap-1 ">
          <div className="w-16 h-[0.875rem] rounded-lg bg-white/10 animate-pulse" />
          <div className="w-40 h-[1.375rem] rounded-lg bg-white/10 animate-pulse" />
          <div className="w-40 h-3 rounded-lg bg-white/10 animate-pulse" />
        </div>
      </div>
      <div className="w-16 h-7 rounded-lg bg-white/10 animate-pulse" />
    </div>
  );
}
function EcosystemItem(props: EcosystemItemData) {
  const [open, setOpen] = useState<boolean>(false);

