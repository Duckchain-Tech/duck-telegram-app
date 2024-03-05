"use client";
import { useMemo } from "react";
import { Icon } from "@/sections/Icon";
import { TipInfo } from "@/sections/LeverItem";

import { InfoType, useQuackData } from "@/hooks/api/useInfo";
import useExperienceInfo from "@/hooks/api/useExperience";
// import AIQ from "@/sections/AiQ";

import ProgressExpriences from "@/sections/ProgressExprience";

import getLevel, { LevelNewType } from "@/utils/formatLever";
import { formatNumberStr } from "@/utils/formatNum";

import ImgEgg from "@/app/assets/images/egg.svg";
import ImgDuck from "@/app/assets/images/duck_token.svg";

export default function QuestUserInfo({
  info,
}: {
  info: InfoType | undefined;
}) {
  const { data: experience } = useExperienceInfo();
  const { decibel } = useQuackData();

  const lever: LevelNewType = useMemo(() => {
    return getLevel(
      experience?.duckEp ?? 0,
      experience?.level ?? 1,
      experience?.nextLevelEp ?? 600
    );
  }, [experience]);
  return (
    <div className="mx-4 px-4 py-2.5 relative bg-[#FFFFFF29] rounded-2xl">
      <div className="flex flex-col ">
        <div className="flex justify-between items-end flex-wrap gap-1">
          {/* <span className="font-bold text-xs pb-0.5 text-white">Level:</span> */}
          {experience ? (
            <TipInfo
              lever={lever.level}
              leverBg={lever.tipInfoIco}
              tipColor={lever.tipColor}
            />
          ) : (
            <div className="w-16 h-6 bg-white/10 animate-pulse rounded-full" />
          )}
          <div className="flex justify-end items-center gap-1 flex-wrap">
            {info ? (
              <Icon
                label={formatNumberStr(info?.eggs ?? 0)}
                icon={ImgEgg.src}
                className="text-[0.625rem] bg-[#FF7800] gap-0.5 font-bold rounded-2xl px-1.5  py-0.5 leading-[1rem]"
                iconClass="w-4 h-4 select-none"
              />
            ) : (
              <div className="w-16 h-5 rounded-full bg-white/10 animate-pulse" />
            )}
            {decibel ? (
              <Icon
                label={formatNumberStr(decibel ?? 0)}
                icon={ImgDuck.src}
                className="font-bold text-[0.625rem] bg-[#FFDA00] rounded-2xl px-1.5  py-0.5 leading-[0.5rem]"
                iconClass="w-4 h-4 select-none"
              />
            ) : (
              <div className="w-16 h-5 rounded-full bg-white/10 animate-pulse" />
            )}
            {/* <AIQ /> */}
          </div>
        </div>
        <ProgressExpriences experience={experience} />
      </div>
    </div>
  );
}
