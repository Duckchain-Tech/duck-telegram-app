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

  return (
    <div className="mt-2 bg-[#181818] rounded-lg py-4 px-3">
      <div className="flex justify-between items-center mb-6">
        <div className="flex justify-start gap-1 items-center font-[EXO2] text-sm font-bold">
          <span>Balance</span>
          <Icon
            icon={ImgTestStar.src}
            label={
              <p className="flex justify-start items-center gap-1">
                {formatFixed(starBalance)}
                {data ? (
                  <span className="text-[0.625rem] font-normal text-white">
                    ({data} depositing...)
                  </span>
                ) : (
                  ""
                )}
              </p>
            }
            className="bg-white/20 rounded-full px-2 py-0.5  text-[#FFDA00]"
            iconClass="w-[0.875rem]"
          />
        </div>
        <div
          className="flex justify-end items-center gap-1  cursor-pointer select-none "
          onClick={() => router.push("/star-records")}
        >
          <Icon
            icon={ImgRecords.src}
            label="Record"
            className="font-[EXO2] font-bold text-sm leading-tight"
            iconClass="w-[0.875rem]"
          />
          <Image src={ImgPoint} alt="" className="w-3" />
        </div>
      </div>
      <div className="flex justify-between items-center">
        {startList?.map((item, index) => (
          <StarItem
            key={item}
            value={item}
            isSlect={setlectNum === index}
            onClick={() => setSetlectNum(index)}
          />
        ))}
      </div>
    </div>
  );
}
export default function StarList({
  setlectNum,
  setSetlectNum,
  startList,
}: {
  setlectNum: number;
  startList: number[];
  setSetlectNum: (num: number) => void;
}) {
  const [showDescribe, setShowDescribe] = useState<boolean>(false);

  return (
    <div className="bg-[#FFFFFF1F] p-3 rounded-2xl font-[EXO2]">
      <StarTitle onClick={() => setShowDescribe(true)} />
      <StarBalance
        setlectNum={setlectNum}
        setSetlectNum={(num: number) => setSetlectNum(num)}
        startList={startList}
      />
      <Describe show={showDescribe} onClose={() => setShowDescribe(false)} />
    </div>
  );
}
