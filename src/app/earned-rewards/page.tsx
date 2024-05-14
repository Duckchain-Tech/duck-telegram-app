"use client";
import { useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { useEarnList, EarnListType } from "@/hooks/api/useEvent";

// import { useWallet, useDisconnect } from "@/sections/wallet/hooks";
import { formatAddress } from "@/utils/formatAddress";
import { useSearchRewordBind } from "@/hooks/api/useRewordBind";

import { useRewordAddress } from "@/hooks/api/useRewordBind";

import { Token } from "@/sections/Icon";
import Empty from "@/sections/Empty";
import Error from "@/sections/Error";
// import ConnectWallet from "@/sections/wallet/index";
import Button from "@/components/Button";

import ImgEarned_bg from "./images/earned_bg.png";
import ImgLoginOut from "./images/login_out.svg";
import ImgWallet from "@/sections/wallet/images/wallet.svg";

function EarnedItem(props: EarnListType) {
  const { balance, color, icon, id, name, projectName, unit } = props;
  return (
    <div className="flex justify-between rank_border items-center w-full  p-3 rounded-xl">
      <Token
        icon={icon}
        name={projectName}
        className="font-semibold text-sm"
        iconClass="w-6"
      />
      <div className="flex justify-end items-center gap-2">
        <span className="font-bold text-[#FFDA00] font-[EXO2Itaic]">
          {balance}
        </span>
        <span className="text-sm">{unit}</span>
      </div>
    </div>
  );
}
function EarnedSkeleton() {
  return (
    <div className="flex justify-between rank_border items-center w-full  p-3 rounded-xl">
      <div className="flex justify-between items-center gap-1">
        <div className="w-6 h-6 rounded-full bg-white/10 animate-pulse" />
        <div className="w-20 h-5 rounded-lg bg-white/10 animate-pulse" />
      </div>
      <div className="w-20 h-5 rounded-lg bg-white/10 animate-pulse" />
    </div>
  );
}
function EarntWallet({ onClick }: { onClick: () => void }) {
  // const { walletList } = useWallet();
  // const { getDisconnect } = useDisconnect();

  const { rewordBindAddress, rewordBindWallet, setRewordBindAddress } =
    useRewordAddress();

