"use client";
import Image from "next/image";

import { useRank } from "@/hooks/api/useRank";

import Empty from "@/sections/Empty";
import Error from "@/sections/Error";

import { formatNumberStr } from "@/utils/formatNum";

import ImgDeposite_bg from "./images/deposite_rank_bg.png";
import ImgMedal1 from "./images/medal1.png";
import ImgMedal2 from "./images/medal2.png";
import ImgMedal3 from "./images/medal3.png";
interface RankType {
  id: number;
  icon: string;
  userName: string;
  totalAmount: string;
  index: number;
}
function RankItem(props: RankType) {
  const { id, icon, userName, totalAmount, index } = props;
  return (
    <div className="flex justify-between rank_border items-center w-full  p-3 rounded-xl">
      <div className="flex justify-start items-center gap-2">
        {index < 4 ? (
          <Image
            src={index === 0 ? ImgMedal1 : index === 1 ? ImgMedal2 : ImgMedal3}
            alt=""
            className="w-6"
          />
        ) : (
          <div className="w-6 h-6 flex justify-center items-center font-semibold text-white/60">
            {index}
          </div>
        )}

        <img src={icon} alt="" className="w-7 rounded-full border" />
        <span className="font-semibold">
          {userName} #{id}
        </span>
      </div>
      <span className="font-bold text-[#FFDA00] font-[EXO2Itaic]">
        {formatNumberStr(Number(totalAmount))}
      </span>
    </div>
  );
}
function DepositeRankSkeleton() {
  return (
    <div className="flex justify-between rank_border items-center w-full  p-3 rounded-xl">
      <div className="flex justify-start items-center gap-2">
        <div className="w-6 h-6 bg-white/10 animate-pulse rounded-full" />
        <div className="w-7 h-7 bg-white/10 animate-pulse rounded-full" />
        <div className="w-14 h-5 bg-white/10 animate-pulse rounded-lg" />
      </div>
      <div className="w-14 h-5 bg-white/10 animate-pulse rounded-lg" />
    </div>
  );
}
export default function DepositeRank() {
  const { data, isLoading } = useRank();

  return (
    <div className="min-h-screen font-[EXO2] relative flex flex-col  items-center bg-[#090909] py-5 px-6 text-white ">
      <Image
        src={ImgDeposite_bg}
        alt=""
        className="absolute top-1 left-6 w-[21rem]"
      />
      <h2 className="font-bold text-lg">Friends' Star deposit amount:</h2>
      <span className="font-bold text-2xl text-[#FFDA00] mb-6">
        {data?.total ?? 0}
      </span>
      <div className="flex flex-col gap-3 w-full">
        {isLoading ? (
          <>
            <DepositeRankSkeleton />
            <DepositeRankSkeleton />
            <DepositeRankSkeleton />
            <DepositeRankSkeleton />
          </>
        ) : !data ? (
          <Error />
        ) : data?.top?.length === 0 ? (
          <Empty />
        ) : (
          data?.top.map((item, index) => {
            return <RankItem {...item} index={index} />;
          })
        )}
      </div>
    </div>
  );
}
