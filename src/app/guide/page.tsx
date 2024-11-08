"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import { useRouter } from "next/navigation";

import useDevice from "@/hooks/useDevice";

import Button from "@/components/Button";
import { Token } from "@/sections/Icon";

import { useBindName, useInfo } from "@/hooks/api/useInfo";

import ImgGuide_detail_bg from "./images/guide_detail_bg.png";

import ImgTg from "./images/tg.svg";
import ImgTon from "./images/ton.svg";
import ImgDuck from "./images/duck.svg";

function GuideText() {
  return (
    <>
      <p className="text-[1.375rem] text-[#FFDA00] leading-[1.75rem] font-black font-[EXO2Itaic]  text-center mt-[5rem] mb-0.5 ">
        Welcome to DuckChain
      </p>
      <p className="text-[1.875rem] mb-[5.25rem] leading-[2.25rem] font-bold guide_tip_shadow font-[EXO2Itaic] text-white text-center">
        TON's Consumer Layer
      </p>
      <p className="font-medium text-lg text-white text-center w-[15.25rem] mx-auto">
        where <span className="text-[#3ABAFD]">TON</span> meets the wider crypto
        universe.
      </p>
    </>
  );
}

let time: any = null;

function GuideProGress() {
  const [current, setCurrent] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);
  const [currentWidth, setCurrentWidth] = useState<number>(0);

  const { clientWidth } = useDevice();

