"use client";
import { useRef, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import { useRouter } from "next/navigation";

import QuestUserInfo from "./QuestsInfo";
import { useInfo } from "@/hooks/api/useInfo";

import { openLink } from "@/utils/share";
import useSwipe from "@/hooks/useSwiper";

import Task from "./task/index";
import QuestsDialog from "@/sections/QuestsDialog";

import ImgBanner1 from "./images/banner1.png";

function Slider({ className, list }: { className?: string; list: number[] }) {
  const swipeRef = useRef<HTMLDivElement>(null);
  const swipeDirection = useSwipe(swipeRef, 50);
  const router = useRouter();

  const [show, setShow] = useState<boolean>(false);

  const STYLES = {
    [-2]: "z-[1]  scale-[0.6] -translate-x-[200%] opacity-0",
    [-1]: "z-[2] scale-[0.8] -translate-x-[96%]  opacity-100",
    0: "z-[3] opacity-100",
    1: "z-[2] scale-[0.8] translate-x-[96%] opacity-100",
    2: "z-[1] scale-[0.6] translate-x-[200%] opacity-0",
  };
  const banner = [
    { ico: ImgBanner1, href: "/quack-ai" },
    { ico: ImgBanner1, href: "/quack-ai" },
    { ico: ImgBanner1, href: "/quack-ai" },
  ];
  const LOCATION = Object.keys(STYLES).map((loc) =>
    parseInt(loc)
  ) as unknown as (keyof typeof STYLES)[];

  const currentRef = useRef(0);
  const [current, setCurrent] = useState(0);
  const onJump = (index: number) => {
    stop();
    currentRef.current = index;
    setCurrent(index);
    loop();
  };

  const onPrev = () => {
    onJump((currentRef.current - 1 + list.length) % list.length);
  };
  const onNext = () => {
    onJump((currentRef.current + 1) % list.length);
  };

  const loopTimeoutRef = useRef<NodeJS.Timeout>();
  const stop = () => {
    clearTimeout(loopTimeoutRef.current);
  };
  const loop = () => {
    stop();
    loopTimeoutRef.current = setTimeout(() => {
      onNext();
    }, 5000);
  };

  useEffect(() => {
    loop();
    return () => {
      stop();
    };
  }, []);
  useEffect(() => {
    if (swipeDirection.direction === "left") {
      stop();
      onNext();
    } else if (swipeDirection.direction === "right") {
      stop();
      onPrev();
    }
  }, [swipeDirection]);
  return (
    <div className="w-full h-[7.5rem] mt-2 overflow-hidden" ref={swipeRef}>
      <div
        className={twMerge(
          "flex justify-center w-full h-full items-center relative",
          className
        )}
      >
        <div className="relative w-full flex-1">
          {list.map((card, index) => {
            let style = "opacity-0 scale-0";
            const loc = LOCATION.find(
              (loc) => index === (current + loc + list.length) % list.length
            );
            if (typeof loc !== "undefined") {
              style = STYLES[loc];
            }

            return (
              <div
                key={index}
                className={twMerge(
                  "absolute left-1/2 top-1/2",
                  "w-[18.875rem]",
                  "origin-top-left transition-all duration-[1000ms]",
                  style
                )}
              >
                <div
                  className={twMerge(
                    "rounded-2xl",
                    "w-full -translate-x-1/2 -translate-y-1/2"
                  )}
                >
                  <div className="w-[18.875rem] select-none relative  h-24 text-white bg-white/10  rounded-xl text-center">
                    <Image
                      src={banner[index % banner.length].ico}
                      alt=""
                      className="w-full h-full select-none"
                    />
                    <span
                      className="absolute font-bold right-3 bottom-4 w-16 h-7 flex justify-center rounded-lg items-center text-black text-sm bg-[#FFDA00] cursor-pointer"
                      onClick={() => {
                        banner[index % banner.length].href.includes("https://")
                          ? openLink(banner[index % banner.length].href)
                          : router.push(banner[index % banner.length].href);
                      }}
                    >
                      GO
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-white flex justify-center items-center gap-2">
          {banner.map((item, index) => {
            return (
              <div
                className={twMerge(
                  "h-1.5 w-1.5 rounded-full duration-[600ms]",
                  index === current % banner.length
                    ? "w-4 bg-white"
                    : "bg-white/30"
                )}
                key={index}
              />
            );
          })}
        </div>
        {show && <QuestsDialog open={show} onClose={() => setShow(false)} />}
      </div>
    </div>
  );
}
export default function Quests() {
  const { data: info } = useInfo();

  return (
    <div className="bg-black h-screen  pt-3 font-[EXO2]">
      <QuestUserInfo info={info} />
      {/* <Slider list={[1, 2, 3, 4, 5, 6, 7, 8, 9]} /> */}
      <Task />
    </div>
  );
}
