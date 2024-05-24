"use client";
import { useRouter } from "next/navigation";
import Image, { StaticImageData } from "next/image";

import { Icon } from "@/sections/Icon";
import LimitedTime from "@/sections/LimitedTime";
import { openLink } from "@/utils/share";

import ImgExplorationBg from "./images/exploration_bg.png";
import ImgGuide from "./images/guide.svg";
import ImgGuidepoint from "@/app/assets/images/point_guide.svg";
import ImgPoint from "./images/point.svg";
import ImgStarIco from "./images/star_ico.svg";
import ImgStakeIco from "./images/stake.svg";
import ImgFrindsIco from "./images/friends_ico.svg";
import ImgQuestsIco from "./images/quests_ico.svg";
import ImgDuckToken from "./images/duck_token.svg";

import ImgEgg from "@/app/assets/images/egg.svg";
import ImgDuck from "@/app/assets/images/duck_token.svg";

export function ExplorationTitle({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex justify-between items-center">
      <h2 className="text-lg font-bold leading-[2rem]">Exploration</h2>
      <div
        className="flex justify-end items-center relative z-20 gap-1 cursor-pointer"
        onClick={onClick}
      >
        <Image src={ImgGuide} alt="" className="w-4" />
        <span className="text-[#FFDA00] text-sm font-semibold leading-none border-b border-[#FFDA00]">
          New User Guide
        </span>
        <Image src={ImgGuidepoint} alt="" className="w-4" />
      </div>
    </div>
  );
}
interface ExplorationItemtype {
  ico: StaticImageData;
  label: string;
  isDuck?: boolean;
  isEgg?: boolean;
  isLimted?: boolean;
  onClick: () => void;
}
