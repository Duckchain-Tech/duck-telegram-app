import { useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

import { useEarnList, EarnListType } from "@/hooks/api/useEvent";

import { Token } from "@/sections/Icon";

import ImgDuck from "../images/duck.svg";

import ImgMore from "../images/more_task.svg";
import ImgNoEarn from "../images/noEarn.svg";

function NoEarn() {
  return (
    <div className="w-full flex  items-center justify-center ">
      <Image src={ImgNoEarn} alt="" className="w-10" />
      <p className="text-xs leading-[1.25rem] text-white/40">
        Spin now to eam rewards!
      </p>
    </div>
  );
}
function EarnSkeleton() {
  return (
    <div className="overflow-hidden">
      <div className="flex justify-start items-center px-6 gap-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="min-w-[7.5rem] h-[3.75rem] bg-white/10 animate-pulse rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}

function EarnItem(props: EarnListType) {
  const { balance, color, icon, id, name, projectName, unit } = props;
  return (
    <div
      className={twMerge("min-w-[7.5rem] h-[3.75rem] p-2 rounded-lg")}
      style={{
        background: `${color}33`,
      }}
    >
      <Token
        icon={icon}
        name={projectName}
        className="font-medium gap-1 text-xs leading-tight"
        iconClass="w-5"
      />
      <div className="flex justify-start mt-0.5 leading-[1.375rem] items-center gap-1 ml-1">
        <span
          className={`text-[1.125rem] font-semibold text-[${color}]`}
          style={{
            color: color,
          }}
        >
          {balance}
        </span>
        <span className="text-xs font-medium text-white/60">{unit}</span>
      </div>
    </div>
  );
}
function DuckSwiper({ data }: { data: EarnListType[] }) {
  const router = useRouter();

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex  justify-start items-center gap-4 pl-6 container">
        {data?.map((item, index) => {
          if (index > 5) return;
          return <EarnItem key={index} {...item} />;
        })}
        <div
          className={twMerge(
            "min-w-[7.5rem] h-[3.75rem]  mr-6 border flex items-center border-white/10 rounded-lg  font-semibold  justify-center gap-1  cursor-pointer select-none",
            data?.length < 5 && "hidden"
          )}
          onClick={() => router.push("/earned-rewards")}
        >
          <p className="text-sm w-[50%] text-center leading-none">View more</p>
          <Image src={ImgMore} alt="" className="w-4" />
        </div>
      </div>
    </div>
  );
}

export default function EventDuck() {
  const router = useRouter();

  const { data, isLoading } = useEarnList();

  return (
    <div className="mt-0">
      <div className="flex justify-between items-center  mx-6 mb-2 leading-tight">
        <h2 className=" text-lg font-bold ">You Earned</h2>
        <span
          className="text-[#FFDA00] font-semibold leading-none  text-xs  border-b border-[#FFDA00] cursor-pointer"
          onClick={() => router.push("/earned-rewards")}
        >
          Details
        </span>
      </div>

      {isLoading ? (
        <EarnSkeleton />
      ) : !data || data?.length === 0 ? (
        <NoEarn />
      ) : (
        <DuckSwiper data={data} />
      )}
    </div>
  );
}
