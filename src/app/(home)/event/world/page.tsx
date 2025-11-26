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
export default function DuckWorld() {
  const [tabLabel, setTabLabel] = useState<string>("On-Going");
  const { data, isLoading } = useWorldList();

  return (
    <div className="min-h-screen font-[EXO2]  relative bg-[#090909] text-white ">
      <WorldHeader />
      <Image src={ImgBg} alt="" className="w-full cursor-pointer select-none" />
      <div className="absolute  top-[9.75rem] left-0 w-full  flex flex-col gap-5 min-h-auto bg-black pb-[9.5rem]">
        <DuckWorldTab
          activeLabe={tabLabel}
          onClick={(label: string) => setTabLabel(label)}
        />
        {isLoading ? (
          <div className="flex flex-col gap-3">
            <PrizeItemSkeleton />
            <PrizeItemSkeleton />
            <PrizeItemSkeleton />
          </div>
        ) : !data || !data?.going || !data?.soon ? (
          <Error />
        ) : (tabLabel === "On-Going" && data?.going.length === 0) ||
          (tabLabel === "Coming Soon" && data?.soon.length === 0) ? (
          <Empty />
        ) : tabLabel === "On-Going" ? (
          <GoingList data={data?.going} />
        ) : (
          <Empty />
          // <SoonList data={data?.soon} />
        )}
      </div>
    </div>
  );
}
