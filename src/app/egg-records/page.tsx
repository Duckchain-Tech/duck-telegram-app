"use client";
import { useEggRecords, EggItem } from "@/hooks/api/useEgg";

import { Icon } from "@/sections/Icon";
import { SimbelTimeLabel } from "@/sections/Item";
import Empty from "@/sections/Empty";
import Error from "@/sections/Error";

import ImgEgg from "@/app/assets/images/egg.svg";

function EggRecordsItem(props: EggItem) {
  const { Id, propertyTaskId, amount, status, createAt } = props;
  return (
    <div className="py-2 border-b border-white/10 font-[EXO2] flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-[#FFDA00] text-lg leading-[1.25rem] font-bold">
          +{amount}
        </span>
        <div className="flex justify-end items-center gap-2">
          <span className="text-white/60 text-xs leading-[1.25rem] ">by</span>
          <span className="font-bold leading-[1.25rem] ">
            {propertyTaskId !== 2 ? "Airdrop" : "Invite"}
          </span>
        </div>
      </div>
      <div className="flex justify-between items-center ">
        <SimbelTimeLabel
          label={createAt}
          className="font-semibold font-[EXO2] leading-[1.25rem]  text-xs text-white/40"
        />
        <Icon
          icon={ImgEgg.src}
          className="text-sm gap-2 leading-[1.25rem]  text-white/60"
          iconClass="w-5"
          label="Received"
        />
      </div>
    </div>
  );
}
