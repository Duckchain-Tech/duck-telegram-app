"use client";

import { useQuackData } from "@/hooks/api/useInfo";

import { Icon } from "@/sections/Icon";

import { formatNumberStr } from "@/utils/formatNum";

import ImgAIQ from "@/app/assets/images/aiq.png";

export default function AIQ() {
  const { qai } = useQuackData();

  if (qai === -1)
    return <div className="w-16 h-5 rounded-full bg-white/10 animate-pulse" />;
  return (
    <Icon
      icon={ImgAIQ.src}
      label={formatNumberStr(qai ?? 0)}
      className="font-bold text-[0.625rem] text-black bg-gradient-to-r from-[#F4DFB2] to-[#DBB378] rounded-2xl px-1.5  py-0.5 leading-[0.5rem]"
      iconClass="w-4 h-4 select-none"
    />
  );
}
