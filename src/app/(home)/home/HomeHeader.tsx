"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { InfoType } from "@/hooks/api/useInfo";
import { CardType } from "@/hooks/api/useCard";
import { Icon } from "@/sections/Icon";
import { TipInfo } from "@/sections/LeverItem";

import useExperienceInfo from "@/hooks/api/useExperience";
import { useQuackData } from "@/hooks/api/useInfo";
// import AIQ from "@/sections/AiQ";

import getLevel, { LevelNewType, getInfoData } from "@/utils/formatLever";
import { formatNumberStr } from "@/utils/formatNum";

import ImgId from "@/app/assets/images/id.svg";
import ImgPointId from "@/app/assets/images/point_id.svg";
import ImgEgg from "@/app/assets/images/egg.svg";
import ImgDuck from "@/app/assets/images/duck_token.svg";
import ImgIdBg from "./images/home_info.png";

export default function HomeHeader({
  info,
  card,
  isHome,
}: {
  info: InfoType | undefined;
  card: CardType | undefined;
  isHome?: boolean;
}) {
  const router = useRouter();
  const { data: experience } = useExperienceInfo();
  const { decibel } = useQuackData();

  const infoData = useMemo(() => {
    return getInfoData(card?.profession ?? "");
  }, [card]);
  const lever: LevelNewType = useMemo(() => {
    return getLevel(
      experience?.duckEp ?? 0,
      experience?.level ?? 1,
      experience?.nextLevelEp ?? 600
    );
  }, [experience]);

  return (
    <div className="relative mx-4">
      <Image src={ImgIdBg} alt="" className="w-full h-[5.5rem] select-none" />
      <div className="absolute top-0 left-0 w-full h-full px-4 flex justify-start items-center gap-3">
        {card ? (
          <Image src={infoData} alt="" className="w-[3.625rem] select-none" />
        ) : (
          <div className="w-[3.625rem] h-[3.625rem] rounded-full bg-black/40 animate-pulse" />
        )}
        <div className="flex-grow flex flex-col gap-1">
          <div className="flex justify-start items-center">
            <div className="flex justify-between w-full items-center gap-1">
              {card ? (
                <div className="flex justify-start gap-1 items-center">
                  <div className="font-bold text-xl mr-2 max-w-24 truncate">
                    {card?.duckName}
                  </div>
                  <div className="font-light leading-tight">
                    #{info?.cardId}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-start gap-2 h-7">
                    <div className="h-5 w-12 bg-black/40 animate-pulse rounded-full" />
                    <div className="h-4 w-8 bg-black/40 animate-pulse rounded-full" />
                  </div>
                </>
              )}
              <div className="cursor-pointer flex justify-end items-end gap-1">
                <Icon
                  label={
                    <span className="border-b leading-none font-bold">
                      ID Card
                    </span>
                  }
                  icon={ImgId.src}
                  className="text-white items-end text-xs"
                  iconClass="w-4 select-none"
                  onClick={() => router.push("/card")}
                />
                <Image src={ImgPointId} alt="" className="w-3 select-none" />
              </div>
            </div>
          </div>
          <div className="flex justify-start gap-1 items-center">
            {card ? (
              <>
                <div className="flex justify-start  flex-wrap  items-end gap-1.5">
                  <Icon
                    label={formatNumberStr(info?.eggs ?? 0)}
                    icon={ImgEgg.src}
                    className="text-[0.625rem] bg-[#FF7800] gap-0.5 font-bold rounded-2xl px-1.5  py-0.5 leading-[1rem]"
                    iconClass="w-4 h-4 select-none"
                  />
                  <Icon
                    label={formatNumberStr(decibel ?? 0)}
                    icon={ImgDuck.src}
                    className="font-bold text-[0.625rem] bg-[#FFDA00] rounded-2xl px-1.5  py-0.5 leading-[0.5rem]"
                    iconClass="w-4 h-4 select-none"
                  />
                  {/* <AIQ /> */}
                  <TipInfo
                    lever={lever.level}
                    leverBg={lever.tipInfoIco}
                    tipColor={lever.tipColor}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="w-16 h-5 rounded-full bg-black/40 animate-pulse" />
                <div className="w-16 h-5 rounded-full bg-black/40 animate-pulse" />
                <div className="w-16 h-5 rounded-full bg-black/40 animate-pulse" />
                <div
                  className={twMerge(
                    "w-16 h-5 rounded-full bg-black/40 animate-pulse",
                    !isHome && "hidden"
                  )}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
