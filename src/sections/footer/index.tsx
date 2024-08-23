"use client";

import { useRouter, usePathname } from "next/navigation";

import { twMerge } from "tailwind-merge";
import Image from "next/image";

import useDevice from "@/hooks/useDevice";

import ImgHome from "./image/home.svg";
import ImgHome_h from "./image/home_h.svg";
// import ImgFriend from "./image/friend.svg";
// import ImgFriend_h from "./image/friend_h.svg";
import ImgStar from "./image/star.svg";
import ImgStar_h from "./image/star_h.svg";
import ImgEvent from "./image/event.svg";
import ImgEvent_h from "./image/event_h.svg";
import Imgquest from "./image/quest.svg";
import Imgquest_h from "./image/quest_h.svg";
import ImgAirdrop from "./image/airdrop.svg";
import ImgAirdrop_h from "./image/airdrop_h.svg";

import ImgBg from "./image/meun.png";
const pathArr = [
  "/",
  "/explore",
  "/guide",
  "/box-records",
  "/card",
  "/star-records",
  "/deposite-rank",
  "/earned-rewards",
  "/star-notice",
  "/leaderboard",
  "/egg-records",
  "/iso-detail",
  "/iso-list",
];
const iconList = [
  {
    img: ImgHome,
    active: ImgHome_h,
    label: "Home",
    href: ["/home"],
  },
  {
    img: ImgStar,
    active: ImgStar_h,
    label: "Star",
    href: ["/star"],
  },
  {
    img: ImgEvent,
    active: ImgEvent_h,
    label: "Mainnet",
    href: ["/event/event", "/event/world"],
  },
  {
    img: Imgquest,
    active: Imgquest_h,
    label: "Earn",
    href: ["/quests"],
  },
  {
    img: ImgAirdrop,
    active: ImgAirdrop_h,
    label: "Airdrop",
    href: ["/airdrop/tokens", "/airdrop/withdrawal"],
  },
];
export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();
  const { clientWidth } = useDevice();
  return (
    <div
      className={twMerge(
        "fixed bottom-0 z-20 bg-[#F7FFC8 w-full p-4 pt-0",
        pathArr.includes(pathname) && "hidden",
        clientWidth && clientWidth > 765 && "max-w-[480px]"
      )}
    >
      <div className="w-full h-full relative">
        <Image src={ImgBg} alt="" />
        <div className="absolute top-1 w-full left-0 ">
          <div
            className={twMerge(
              "rounded-full  relative  px-4 py-1 gap-2 flex justify-center items-end",
              pathArr.includes(pathname) && "hidden"
            )}
          >
            {iconList.map((item, index) =>
              index == 2 ? (
                <div
                  key={item.href[0]}
                  className={twMerge(
                    "relative flex cursor-pointer  flex-col items-center justify-center w-16 px-1 py-1.5  gap-1.5 rounded-[260rem]  rounded-t-full h-[4.75rem] ",
                    item.href.includes(pathname) && "bg-[#FFDA00] "
                  )}
                  onClick={() => router.push(item.href[0])}
                >
                  <Image
                    src={item.href.includes(pathname) ? item.active : item.img}
                    alt=""
                    className="select-none "
                  />

                  <span
                    className={twMerge(
                      "z-10 text-xs font-medium leading-tight text-white",
                      item.href.includes(pathname) && "text-black text-sm"
                    )}
                  >
                    {item.label}
                  </span>
                </div>
              ) : (
                <div
                  key={item.href[0]}
                  className={twMerge(
                    "relative flex cursor-pointer  flex-col items-center justify-center w-14 py-2  gap-1.5 rounded-2xl ",
                    item.href.includes(pathname) && "bg-[#FFDA00] "
                  )}
                  onClick={() => router.push(item.href[0])}
                >
                  <Image
                    src={item.href.includes(pathname) ? item.active : item.img}
                    alt=""
                    className="select-none"
                  />

                  <span
                    className={twMerge(
                      "z-10 text-xs font-medium leading-tight text-white",
                      item.href.includes(pathname) && "text-black "
                    )}
                  >
                    {item.label}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
