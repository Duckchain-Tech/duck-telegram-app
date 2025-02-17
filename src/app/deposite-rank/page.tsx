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
