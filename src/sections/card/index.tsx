"use client";
import { useMemo } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { InfoType } from "@/hooks/api/useInfo";
import { useCard } from "@/hooks/api/useCard";
import useExperienceInfo from "@/hooks/api/useExperience";

import getLevel, { LevelNewType } from "@/utils/formatLever";

import { TipStar } from "@/sections/LeverItem";
function SkeletonItem({ className }: { className?: string }) {
  return (
    <div className={"flex justify-center z-20"}>
      <div
        className={twMerge(
          "mb-1 h-7 w-20 bg-white/10 animate-pulse rounded-lg",
          className
        )}
      />
    </div>
  );
}
export function ID({
  info,
  isGuide,
}: {
  info: InfoType | any;
  isGuide?: boolean;
}) {
  const { data: cardData } = useCard();
  const { data: experience } = useExperienceInfo();

  const lever: LevelNewType = useMemo(() => {
    return getLevel(
      experience?.duckEp ?? 0,
      experience?.level ?? 1,
      experience?.nextLevelEp ?? 600
    );
  }, [experience]);

  return (
    <div className={twMerge(isGuide && "pb-10 ")}>
      <div className="px-4 font-[EXO] py-4 text-white">
        <h2
          className="font-extrabold text-[1.25rem] leading-[2.5rem] text-center "
          id="target"
        >
          Duck Planet lD Card
        </h2>
        {info ? (
          <p className="font-extrabold text-[2.5rem] leading-none text-center">
            No. {info.cardId}
          </p>
        ) : (
          <SkeletonItem className="bg-black/10" />
        )}

        <div className={"bg-black p-2  mt-0 rounded-xl text-white"}>
          {!cardData || !info ? (
            <div className="rounded-lg   mb-2  mx-auto  h-[21rem] w-full bg-white/10 animate-pulse cursor-pointer"></div>
          ) : (
            <div className="w-full relative">
              <div
                className={twMerge(
                  "w-full h-full p-1 bg-white rounded-lg",
                  info && "bg-gradient-to-r from-[#FFE757] to-[#FFB201]"
                )}
              >
                <img
                  src={cardData?.image}
                  alt=""
                  className="w-full h-[21rem]  rounded-lg  cursor-pointer"
                />
              </div>

              <Image
                src={lever.img}
                alt=""
                className="absolute -top-10 -right-6 w-[6rem]"
              />
              <TipStar star={lever.tipStar} starIco={lever.tipStaricon} />
            </div>
          )}
          {info ? (
            <h2
              className="font-bold  text-2xl leading-[2rem] text-center mb-1"
              style={{ color: lever.textColor }}
            >
              {info.duckName}
            </h2>
          ) : (
            <SkeletonItem />
          )}
          {!cardData ? (
            <div className="w-[16rem] h-[0.875rem] bg-white/10 mx-auto  mb-4 animate-pulse rounded-sm" />
          ) : (
            <p className="font-extralight text-whie/60 leading-[1.375rem] text-center pb-4">
              {cardData?.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
