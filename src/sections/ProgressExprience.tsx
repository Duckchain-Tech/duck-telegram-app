"use client";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { ExperienceType } from "@/hooks/api/useExperience";

import getLevel, { LevelNewType } from "@/utils/formatLever";

export default function ProgressExpriences({
  experience,
  className,
  bgClass,
  textClass,
}: {
  experience: ExperienceType | undefined;
  className?: string;
  bgClass?: string;
  textClass?: string;
}) {
  const lever: LevelNewType = useMemo(() => {
    return getLevel(
      experience?.duckEp ?? 0,
      experience?.level ?? 1,
      experience?.nextLevelEp ?? 600
    );
  }, [experience]);
  return (
    <div
      className={twMerge(
        "flex justify-between items-center gap-1 mt-2.5",
        className
      )}
    >
      {experience ? (
        <div
          className={twMerge(
            "h-2 w-full bg-[#0D0C00]  rounded-full  overflow-hidden",
            bgClass
          )}
        >
          <div
            className="bg-[#FFDA00] h-full rounded-full flex justify-center items-center"
            style={{ width: `${lever.radio}%` }}
          />
        </div>
      ) : (
        <div
          className={twMerge(
            "w-full h-2 bg-white/10 animate-pulse rounded-lg",
            bgClass
          )}
        />
      )}
      <p className="text-xs leading-[1.125rem]">
        <span className="font-semibold text-white">
          {experience?.duckEp ?? 0}
        </span>
        <span className={twMerge(" text-white/40", textClass)}>
          /{lever.end}
        </span>
      </p>
    </div>
  );
}
