"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import { useMintData } from "@/hooks/api/useEvent";
import { useTransportTotal } from "@/hooks/api/useStar";
import { formatFixed, formatNumber } from "@/utils/formatNum";

import Describe from "@/sections/Describe/index";
import { Icon } from "@/sections/Icon";

import ImgRecords from "./images/records.svg";
import ImgPoint from "./images/point.svg";
import ImgTestStar from "./images/testStar.svg";
import ImgStar from "./images/star.svg";
import ImgQuest from "./images/quests.svg";
import ImgStar1 from "./images/star1.svg";

function StarTitle({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex justify-between items-center">
      <h2 className="flex justify-start gap-1 font-bold text-sm">
        Deposit{" "}
        <Icon
          icon={ImgStar.src}
          label="to DuckChain"
          iconClass="w-5 select-none"
          className=""
          onClick={onClick}
        />
      </h2>
      <Icon
        icon={ImgQuest.src}
        label={<span className="underline">What is Star</span>}
        iconClass="w-5 select-none"
        className="cursor-pointer font-semibold text-xs text-[#FFDA00]"
        onClick={onClick}
      />
    </div>
  );
}
function StarItem({
  value,
  isSlect,
  onClick,
}: {
  value: number;
  isSlect: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className={twMerge(
        "w-16 py-2 flex rounded justify-center cursor-pointer select-none items-center gap-0.5 bg-white text-black",
        isSlect && "bg-[#FFDA00]"
      )}
      onClick={onClick}
    >
      <Image src={ImgStar1} alt="" className="h-4 w-auto" />
      <span className="font-bold font-[EXO2] text-xs">
        {formatNumber(value ?? 0)}
      </span>
    </div>
  );
}
function StarBalance({
  setlectNum,
  startList,
  setSetlectNum,
}: {
  setlectNum: number;
  startList: number[];
  setSetlectNum: (num: number) => void;
}) {
  const router = useRouter();
  const { data } = useTransportTotal();
  const { starBalance } = useMintData();

