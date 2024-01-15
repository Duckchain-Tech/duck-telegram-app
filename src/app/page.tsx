"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import Image from "next/image";

import { useInfo } from "@/hooks/api/useInfo";

import Notice from "@/sections/Notice";
import { IconText } from "@/sections/Icon";

import ImgMaskBg from "@/app/assets/images/mask_notice.png";

import ImgShip from "@/app/assets/images/ship.png";
import ImgBg from "@/app/assets/images/loading_bg.png";
import ImgDuck from "@/app/assets/images/duck.svg";

function LoadingMask({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h-screen relative bg-[#08091B] flex flex-col gap-8">
      <Image src={ImgBg} alt="" className="min-h-screen object-cover" />
      <div className="absolute flex items-center flex-col top-0 left-0 w-full h-screen">
        <IconText
          ico={ImgDuck.src}
          label="DuckChain"
          icoClass="w-7"
          className="pt-6 font-extrabold font-[EXO2Itaic] mb-4"
        />
        <div className="text-center border-text text-2xl font-extrabold font-[EXO2Itaic] mb-10 text-white">
          The chain where
          <br />
          AI agents live, earn,
          <br />
          and grow.
        </div>
        <Image src={ImgShip} alt="" className="w-full" />
        {children}
      </div>
    </div>
  );
}
let time: any = null;
function LoadingPross({ isLoading }: { isLoading: boolean }) {
  const [width, setWidth] = useState<number>(0);
  const widthRef = useRef<number>(0);
  const countRef = useRef<number>(0);
  const availWidth = 250;
  const progress = useCallback(() => {
    time = setInterval(() => {
      const max = Math.min(availWidth - widthRef.current, 20);
      widthRef.current += Math.random() * max;

      if (widthRef.current >= 99 || isLoading) {
        setWidth(100);
        return clearInterval(time);
      }
      setWidth(widthRef.current);
    }, 500);
  }, [countRef, widthRef]);
  useEffect(() => {
    progress();
    return () => clearInterval(time);
  }, [isLoading]);
  return (
    <div className="absolute bottom-12 left-12 right-12">
      <p className="font-[EXO2]  animate-pulse text-[#FFDA00] leading-tight text-center font-bold mb-3">
        loading DuckChain...
      </p>
      <div className="w-full relative z-20 h-2 bg-white/20 rounded-[1.25rem]">
        <div
          className="rounded-[1.25rem] h-full bg-gradient-to-r from-[#FBFF00]  to-[#FF7002] transition-all"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
export default function Index() {
  const { data: info, isLoading } = useInfo();
  const router = useRouter();
  useEffect(() => {
    info &&
      info.duckName == null &&
      setTimeout(() => {
        router.push("/guide"), 1500;
      });
    info &&
      info.duckName &&
      setTimeout(() => {
        // router.push("/star-notice"), 1500;
        router.push("/quests"), 1500;
      });
  }, [info]);

  return (
    <LoadingMask>
      {/* <Notice /> */}
      <LoadingPross isLoading={isLoading} />
    </LoadingMask>
  );
}
