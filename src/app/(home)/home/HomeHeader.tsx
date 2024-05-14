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

