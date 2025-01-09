"use client";
import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import Button from "@/components/Button";

import ImgStarNoticle from "./images/star_noticle.png";
import ImgBg from "@/app/assets/images/loading_bg.png";

function ExploreProgress({ step, number }: { step: number; number: number }) {
  return (
    <div className="fixed top-4 right-6 left-6 z-30">
      <div
        className={twMerge("grid grid-cols-3 gap-2 w-full")}
        style={{
          gridTemplateColumns: `repeat(${number}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: number }, (_, i) => (
          <div
            key={i}
            className={twMerge(
              "h-1 rounded-full",
              i === step ? "bg-white" : "bg-white/30"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function StarNoticList() {
  const router = useRouter();
  const playNow = async () => {
    await new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        router.push("/quests");
        resolve();
      }, 1000);
    });
  };
  return (
    <div className="bg-[#090909] min-h-screen">
      <Image src={ImgBg} alt="" className="min-h-screen object-cover" />
      <div className="absolute flex items-center flex-col top-0 left-0 w-full h-screen">
        <p className="pt-7 mb-2 text-[2rem] leading-[1.4] border-text pl-10 font-[EXO2Itaic] w-full text-start font-extrabold text-white">
          Register Your
          <br />
          EVM Address
          <br />
          by <span className="text-[#FFDA00]">Aug 27</span>
        </p>
        <Image src={ImgStarNoticle} alt="" className="w-full mb-3" />
        <p className="text-center font-[EXO2Itaic] leading-[1.6] text-lg font-extrabold border-text">
          Link your EVM address to sync
          <br />
          <span className="text-[#FFDA00]"> AIQ points </span>to our partner
          <br />
          rewards system.
        </p>
        <Button
          className="bg-[#FFDA00] text-black z-30 rounded-2xl btn_shadow h-12 font-bold text-lg fixed bottom-8 right-5 left-5 font-[EXO2]"
          onClick={() => playNow()}
        >
          Register Now
        </Button>
      </div>
    </div>
  );
}

export default function StarNoticle() {
  return (
    <div className="bg-[#090909] relative w-full min-h-screen text-center font-[EXO2]">
      <StarNoticList />
    </div>
  );
}
