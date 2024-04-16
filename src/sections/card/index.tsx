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

