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

  return (
    <div className="relative">
      <Image
        src={ImgEvent}
        className="w-full h-[21.75rem]"
        alt=""
        draggable="true"
      />
      <Image
        src={ImgEvent_bg1}
        alt=""
        className="absolute top-1 left-1 w-[16rem] z-20"
      />
      <Image
        src={ImgEvent_bg2}
        alt=""
        className="absolute bottom-[5.2rem] left-5  w-[20.75rem] "
      />
      <div className="absolute top-0 left-0 z-10 px-5  font-[EXO2]  my-4 w-full">
        <div className="flex justify-between items-center -mr-3">
          <h2 className="font-bold text-xl">XXX Rush Campaign</h2>
          <Icon
            icon={ImgPoitn.src}
            className="flex-row-reverse cursor-pointer font-bold gap-0 text-sm text-black"
            label="Details"
            iconClass="select-none w-5 h-5"
            onClick={() => {}}
          />
        </div>
        <div className="flex text-[#FF6812] justify-between items-center mt-7 ">
          <UtcItem time="12.00" datetime="8.17" />
          <Icon
            icon={ImgUtcPoint.src}
            className="flex-col  cursor-pointer font-bold gap-0 text-xs text-[#FF6812]"
            label="UTC"
            iconClass="select-none w-6"
          />
          <UtcItem time="12.00" datetime="8.24" />
        </div>
        <p className="mt-2 text-sm px-2.5 leading-[1.375rem]">
          Invite friends within a specified time to win big prizes!
        </p>
        <div className="flex justify-between items-center gap-2 mt-[1.125rem]">
          <EventItem
            className="w-[6.875rem]"
            label="Invited Friends"
            value="111"
            icon={ImgFriend}
          />
          <EventItem
            className="w-[5.5rem]"
            label="Your Rank"
            value="12311"
            icon={ImgRank}
          />
          <EventItem
            className="w-[5.5rem]"
            label="Leaderboard"
            value=""
            icon={Imgleader}
            isView={true}
          />
        </div>
        <Clipboard
          className="flex justify-between h-11 w-full gap-4 mt-6"
          text={botUrl(code?.inviteCode)}
        >
          <div
            className="leading-normal flex-grow text-center bg-black text-white cursor-pointer  rounded-full py-2.5 font-bold"
            onClick={() => shareOnTelegram(code?.inviteCode)}
          >
            Invite Friends
          </div>
          <div className="bg-black w-11 h-11 cursor-pointer rounded-full flex justify-center items-center">
            <Image
              src={ImgCopy}
              alt=""
              className="w-6  cursor-pointer select-none"
            />
          </div>
        </Clipboard>
      </div>
    </div>
  );
}
