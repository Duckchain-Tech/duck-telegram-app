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
export function ExplorationItem(props: ExplorationItemtype) {
  return (
    <div className="h-[3.25rem] cursor-pointer bg-[#F7FFC8] rounded-xl p-3 flex justify-between items-center">
      <div className="flex justify-start items-center gap-1">
        <Icon
          icon={props.ico.src}
          label={
            <span className="text-black leading-[2rem] text-sm font-none font-bold">
              {props.label}
            </span>
          }
          iconClass="w-7"
          className="gap-2"
        />
        {props.isEgg && <Image src={ImgEgg} alt="" className="w-[1.125rem]" />}
        {props.isDuck && (
          <Image src={ImgDuck} alt="" className="w-[1.125rem]" />
        )}
        {props.isLimted && <LimitedTime />}
      </div>
      <Image src={ImgPoint} alt="" className="w-6" onClick={props.onClick} />
    </div>
  );
}
export default function Exploration() {
  const router = useRouter();
  return (
    <div className="text-white px-4 mt-4 flex flex-col gap-2 relative">
      <Image
        src={ImgExplorationBg}
        alt=""
        className="absolute w-[12.75rem] z-10 top-0 right-2 select-none"
      />
      <ExplorationTitle onClick={() => router.push("/explore")} />
      {/* <ExplorationItem
        ico={ImgDuckToken}
        label="Bridge to Stake $DUCK"
        onClick={() => openLink("https://t.me/DuckChain_Bridge_bot/bridge")}
      /> */}
      {/* <ExplorationItem
        ico={ImgStarIco}
        label="Eggs Season"
        isLimted={true}
        onClick={() => router.push("/event/event")}
      />
      <ExplorationItem
        ico={ImgFrindsIco}
        label="Invite Friends"
        isLimted={true}
        isDuck={true}
        isEgg={true}
        onClick={() => router.push("/friends")}
      />
      <ExplorationItem
        ico={ImgQuestsIco}
        label="Complete Quests"
        isDuck={true}
        onClick={() => router.push("/quests")}
      /> */}
    </div>
  );
}
