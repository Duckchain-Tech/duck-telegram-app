"use client";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import { useBoxCords, BoxCordsType } from "@/hooks/api/useBox";

import { LightText, TimeLabel, MediumText } from "@/sections/Item";
import Empty from "@/sections/Empty";
import Error from "@/sections/Error";

// import ImgBack from "@/app/assets/images/back_white.svg";

function RecordsItem({ data }: { data: BoxCordsType }) {
  return (
    <div className="flex justify-between text-start items-center  py-3 border-b-[0.1px] border-white/40">
      <div className={twMerge("w-[4.25rem]")}>
        <MediumText label={"-" + data.quantity} className="text-white " />
      </div>
      <div className={twMerge("w-[6.5rem]")}>
        <span className="font-medium text-sm text-[#FFDA00]">
          +{data.obtain}
        </span>
        <span className="text-[0.625rem] text-[#999999]">(DUCK)</span>
      </div>
      <div className={twMerge("w-[8.75rem]")}>
        <TimeLabel label={data.timestamp} />
      </div>
    </div>
  );
}
function RecordsSkeleton() {
  return (
    <div className="flex justify-between   py-3 border-b-[0.1px] border-white/40">
      <div className={twMerge("w-[4.25rem]")}>
        <div className="w-10  h-4 my-[0.1875rem] bg-white/10 animate-pulse rounded-sm"></div>
      </div>
      <div className={twMerge("w-[6.5rem]")}>
        <div className="w-10 h-4 my-[0.1875rem] bg-white/10 animate-pulse rounded-sm"></div>
      </div>
      <div className={twMerge("w-[8.75rem]")}>
        <div className="w-24 h-4 my-[0.1875rem] bg-white/10 animate-pulse rounded-sm"></div>
      </div>
    </div>
  );
}
function RecordsTh() {
  return (
    <div className="flex justify-between text-start  py-3 ">
      <div className={twMerge("w-[4.25rem]")}>
        <LightText label="QUANTITY" />
      </div>
      <div className={twMerge("w-[6.5rem]")}>
        <LightText label="OBTAIN" />
      </div>
      <div className={twMerge("w-[8.75rem]")}>
        <LightText label="TIME" />
      </div>
    </div>
  );
}
