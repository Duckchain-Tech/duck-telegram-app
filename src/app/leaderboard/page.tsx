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
