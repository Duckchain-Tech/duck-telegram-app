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

export default function Records() {
  // const router = useRouter();
  const { data, isLoading } = useBoxCords();
  return (
    <div className="min-h-screen bg-black text-white px-6 py-6 ">
      {/* <div className="grid grid-cols-4">
        <Image
          src={ImgBack}
          alt=""
          className="w-6 cursor-pointer select-none"
          onClick={() => router.back()}
        />
        <h2 className="text-lg leading-[1.375rem] text-center font-medium col-span-2">
          Open Record
        </h2>
      </div> */}
      <h2 className="text-lg text-center leading-[1.375rem] text-center font-medium col-span-2">
        Open Record
      </h2>
      <ul className="mt-4">
        {isLoading ? (
          <>
            <RecordsTh />
            <RecordsSkeleton />
            <RecordsSkeleton />
            <RecordsSkeleton />
            <RecordsSkeleton />
            <RecordsSkeleton />
            <RecordsSkeleton />
          </>
        ) : !data ? (
          <Error />
        ) : data.length > 0 ? (
          <div>
            <RecordsTh />
            {data?.map((item) => (
              <RecordsItem key={item?.timestamp} data={item} />
            ))}
          </div>
        ) : (
          <Empty />
        )}
      </ul>
    </div>
  );
}
