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

  let proGress_list = [
    {
      ico: ImgTg.src,
      name: "Analyzing Telegram Activity...",
    },
    {
      ico: ImgTon.src,
      name: "Evaluating Ton Chain Engagement...",
    },
    {
      ico: ImgDuck.src,
      name: "Assessing Personality Traits...",
    },
  ];
  const router = useRouter();
  const widthRef = useRef<number>(0);
  const { trigger: bind } = useBindName();
  const { data: info } = useInfo();

  const bindName = async () => {
    if (currentWidth === 120) {
      const res = await bind({ duckName: info?.defaultName });
      res && router.push("/star-notice");
    }
  };

  const progress = useCallback(
    (current: number) => {
      time = setInterval(() => {
        widthRef.current += 20;
        if (widthRef.current === 40) {
          setCurrent(1);
        } else if (widthRef.current === 80) {
          setCurrent(2);
        } else if (widthRef.current === 120) {
          setCurrentWidth(120);
          return clearInterval(time);
        }
        setWidth(widthRef.current);
      }, 1000);
    },
    [widthRef]
  );
  useEffect(() => {
    progress(current);
    return () => clearInterval(time);
  }, [current]);
  useEffect(() => {
    if (info) {
      info?.duckName && router.push("/star-notice");
    }
    if (info && !info?.duckName) {
      bindName();
