import Image, { StaticImageData } from "next/image";

import { twMerge } from "tailwind-merge";

import { Token } from "@/sections/Icon";

import ImgBg from "./images/leader_bg.png";
import ImgCrown1 from "./images/crown1.png";
import ImgCrown2 from "./images/crown2.png";
import ImgCrown3 from "./images/crown3.png";
import ImgLeader from "./images/leader_bg.png";
import ImgMedal1 from "./images/medal1.png";
import ImgMedal2 from "./images/medal2.png";
import ImgMedal3 from "./images/medal3.png";
import ImgPodium1 from "./images/podium1.svg";
import ImgPodium2 from "./images/podium2.svg";
import ImgPodium3 from "./images//podium3.svg";
import ImgPodium_icon from "./images/podium_ico.svg";

import ImgFriend from "./images/friends.svg";
import ImgFriend_ from "./images/friends_.svg";
import ImgDuckCoin from "@/app/assets/images/duck_token.svg";

import ImgAvatar from "./images/avatar.png";

interface PodiumType {
  podium: StaticImageData;
  crown: StaticImageData;
  medal: StaticImageData;
  icoClass: string;
  className: string;
  name: React.ReactNode;
  id: React.ReactNode;
  friends: React.ReactNode;
  duck: React.ReactNode;
}
function PodiumInfo({
  name,
  id,
  friends,
  duck,
}: {
  name: React.ReactNode;
  id: React.ReactNode;
  friends: React.ReactNode;
  duck: React.ReactNode;
}) {
  return (
    <div className="absolute top-2 left-0 w-full h-full flex flex-col items-center justify-center">
      <p className="font-bold">
        {name}
        <span className="ml-2 font-[EXO2Itaic] font-light">{id}</span>
      </p>
      <Token
        icon={ImgFriend.src}
        name={friends}
        className="font-normal text-xs text-black/60 gap-1"
        iconClass="w-4"
      />
      <Token
        icon={ImgDuckCoin.src}
        name={duck}
        className="mt-2 gap-1 font-bold text-sm"
        iconClass="w-5"
      />
    </div>
  );
}
function PodiumMedal({
  crown,
  medal,
  icoClass,
}: {
  crown: StaticImageData;
  medal: StaticImageData;
  icoClass: string;
}) {
  return (
    <div className="absolute -top-[5.2rem] left-0 w-full flex justify-center items-center flex-col">
      <Image src={crown} alt="" className="w-6" />
      <div
        className={twMerge(
          "w-[4.5rem] h-[4.5rem] rounded-full border-2",
          icoClass
        )}
      ></div>
      <Image
        src={medal}
        alt=""
        className="w-8 absolute -bottom-2 left-1/2 -translate-x-1/2"
      />
    </div>
  );
}
function Podium(props: PodiumType) {
  const { podium, crown, medal, icoClass, className, name, id, friends, duck } =
    props;
  return (
    <div className="relative">
      <PodiumMedal crown={crown} medal={medal} icoClass={icoClass} />
      <Image src={podium} alt="" className={className} />
      <PodiumInfo duck={duck} name={name} id={id} friends={friends} />
    </div>
  );
}
interface LeaderboardItemType {
  isMy?: boolean;
}
function LeaderboardItem(props: LeaderboardItemType) {
  return (
    <div
      className={twMerge(
        "flex justify-between  items-center border-b-[0.5px] p-3 border-[#999999]",
        props.isMy &&
          "fixed bottom-3 left-3 right-3 bg-[#FFDA00] border-2 rounded-3xl border-black"
      )}
    >
      <div className="flex justify-start relative items-center gap-2">
        <Token
          className="flex-row-reverse gap-5 font-bold "
          icon={ImgAvatar.src}
          name="4"
          iconClass="w-12"
        />
        <div className="flex flex-col gap-1 justify-center items-center">
          <span className="font-bold leading-[1.375rem] max-w-20 truncate">
            Godoflazy
          </span>
          <Token
            icon={ImgFriend_.src}
            name={"10"}
            className="font-normal justify-start w-full text-xs text-black gap-1"
            iconClass="w-4"
          />
        </div>
        {props.isMy && (
          <span className="px-1.5 py-1 rounded-lg bg-black text-[#FFDA00] font-semibold text-xs absolute top-0 -right-8">
            Me
          </span>
        )}
      </div>
      <Token
        className="font-black text-[#FF6812]"
        icon={ImgDuckCoin.src}
        name="50000"
      />
    </div>
  );
}
export default function Leaderboard() {
  return (
    <div className="min-h-screen relative  bg-[#181818] font-[EXO2]">
      <Image src={ImgBg} alt="" className="select-none w-full" />
      <div className="absolute top-0  left-0 w-full min-h-screen flex flex-col">
        <h2 className="font-bold text-3xl text-center text-white mt-6 mb-8">
          Leaderboard
        </h2>
        <div className="px-6 mt-[7.5rem] relative flex justify-center items-end">
          <Image
            src={ImgPodium_icon}
            alt=""
            className="absolute top-2 right-7 z-20"
          />
          <Podium
            className="w-24"
            crown={ImgCrown2}
            medal={ImgMedal2}
            podium={ImgPodium2}
            icoClass="border-[#AFBAC1]"
            name="Mrain"
            id="#4"
            friends="8000"
            duck="50000"
          />
          <Podium
            className="flex-grow"
            crown={ImgCrown1}
            medal={ImgMedal1}
            podium={ImgPodium1}
            icoClass="border-[#F3D051]"
            name="Mrain"
            id="#4"
            friends="8000"
            duck="50000"
          />
          <Podium
            className="w-24"
            crown={ImgCrown3}
            medal={ImgMedal3}
            podium={ImgPodium3}
            icoClass="border-[#CF8E41]"
            name="Mrain"
            id="#4"
            friends="8000"
            duck="50000"
          />
        </div>
        <div className="flex-grow bg-[#F7FFC8] pb-24 px-4 py-2 rounded-tl-2xl rounded-tr-2xl">
          <LeaderboardItem />
          <LeaderboardItem />
          <LeaderboardItem />
          <LeaderboardItem />
          <LeaderboardItem />
          <LeaderboardItem />
          <LeaderboardItem />
          <LeaderboardItem />
        </div>
        <LeaderboardItem isMy={true} />
      </div>
    </div>
  );
}
