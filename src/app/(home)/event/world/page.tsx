"use client";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";

import { useWorldList } from "@/hooks/api/useEvent";

import GoingList from "./Going";
import SoonList from "./Soon";
import WorldHeader from "./WorldHeader";
import { PrizeItemSkeleton } from "./PrizeItem";

import Empty from "@/sections/Empty";
import Error from "@/sections/Error";

import ImgBg from "./images/world_bg.png";
import imgTabL from "./images/tab_star_l.svg";
import imgTabR from "./images/tab_star_r.svg";

function DuckWorldTab({
  activeLabe,
  onClick,
}: {
  activeLabe: string;
  onClick: (label: string) => void;
}) {
  return (
    <div className="font-bold mx-6 relative text-sm flex leading-[1.5rem] justify-center gap-4 rounded-xl py-2 px-3 bg-white/10 items-center">
      <Image src={imgTabL} alt="" className="absolute -top-1 -left-6" />
      <Image src={imgTabR} alt="" className="absolute top-2 -right-4" />
      <span
        className={twMerge(
          "py-1 text-center w-36 rounded-lg cursor-pointer",
          activeLabe === "On-Going" && "bg-[#FFDA00] text-black"
        )}
        onClick={() => onClick("On-Going")}
      >
        On-Going
      </span>
      <span
        className={twMerge(
          "py-1 text-center w-36 rounded-lg cursor-pointer",
          activeLabe === "Coming Soon" && "bg-[#FFDA00] text-black"
        )}
        onClick={() => onClick("Coming Soon")}
      >
        Coming Soon
      </span>
    </div>
  );
}
