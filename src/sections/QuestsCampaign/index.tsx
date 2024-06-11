"use client";
import Image, { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

import { useInviteCode } from "@/hooks/api/useCode";

import { Icon } from "@/sections/Icon";
import Clipboard from "@/components/Clipboard/index";

import { botUrl, shareOnTelegram } from "@/utils/share";

import ImgEvent from "./images/event_bg.png";
import ImgPoitn from "./images/point.svg";
import ImgUtcPoint from "./images/utc_point.svg";
import ImgFriend from "./images/event_friend.svg";
import ImgRank from "./images/event_rank.svg";
import Imgleader from "./images/event_leader.svg";
import ImgEvent_bg1 from "./images/event_bg1.png";
import ImgEvent_bg2 from "./images/event_bg2.png";
import ImgCopy from "@/app/assets/images/copy.svg";

function UtcItem({ datetime, time }: { datetime: string; time: string }) {
  return (
    <div className="w-32 font-[EXO2Itaic] font-bold text-lg rounded-lg h-8 bg-[#FFDA00]/20 flex justify-center items-center gap-2">
      {datetime}
      <span className="text-sm font-semibold font-[EXO2] mt-1">{time}</span>
    </div>
  );
}
function EventItem({
  className,
  icon,
  label,
  value,
  isView,
}: {
  className: string;
  icon: StaticImageData;
  label: string;
  value: string;
  isView?: boolean;
}) {
  const router = useRouter();
  return (
    <div
      className={twMerge(
        "rounded-lg  text-center flex flex-col justify-center items-center h-[5.5rem]",
        className
      )}
      style={{ backgroundColor: "rgba(0, 0 ,0 ,0.04)" }}
    >
      <Image src={icon} alt="" className="w-5 h-5" />
      <p className="font-[EXO2] text-xs leading-tight mt-2 mb-3">{label}</p>
      {isView ? (
        <Icon
          icon={ImgPoitn.src}
          className="flex-row-reverse cursor-pointer  gap-1 text-sm text-black"
          label="View"
          iconClass="select-none w-3 h-3"
          onClick={() => router.push("/leaderboard")}
        />
      ) : (
        <div className="font-[EXO2Itaic] font-bold text-sm leading-[1.375rem]">
          {value}
        </div>
      )}
    </div>
  );
}
export default function QuestsEvent() {
  const { data: code } = useInviteCode();

