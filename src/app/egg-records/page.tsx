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
function EggRecordsSkeleton() {
  return (
    <div className="py-2 border-b border-white/10 font-[EXO2] flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <div className="w-10 h-5 rounded bg-white/10 animate-pulse" />
        <div className="w-20 h-5 rounded bg-white/10 animate-pulse" />
      </div>
      <div className="flex justify-between items-center ">
        <div className="w-20 h-5 rounded bg-white/10 animate-pulse" />
        <div className="w-10 h-5 rounded bg-white/10 animate-pulse" />
      </div>
    </div>
  );
}
export default function EggRecords() {
  const { data, isLoading } = useEggRecords();
  // console.log(data);
  return (
    <div className="min-h-screen font-[EXO2] relative flex flex-col  items-center bg-[#090909] py-5 px-6 text-white ">
      <h2 className="font-bold text-lg mb-4">Eggs Activity Log</h2>
      <div className="flex flex-col gap-2 w-full">
        {isLoading ? (
          <>
            <EggRecordsSkeleton />
            <EggRecordsSkeleton />
            <EggRecordsSkeleton />
            <EggRecordsSkeleton />
          </>
        ) : !data ? (
          <Error />
        ) : data?.length === 0 ? (
          <Empty />
        ) : (
          data?.map((item, index) => {
            return <EggRecordsItem {...item} key={index} />;
          })
        )}
      </div>
    </div>
  );
}
