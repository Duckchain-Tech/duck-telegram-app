"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

import Button from "@/components/Button";
import { Dialog } from "@/components/Popover/Dialog";
import { Icon } from "./Icon";

import { showError } from "@/components/Popover/Message";

import ImgDuck from "@/app/assets/images/duck_token.svg";
import ImgBg from "./images/quests_dialog.png";

function QuestsDialogSkeleton() {
  return (
    <div className="flex justify-between items-center w-full p-3 box-border bg-[#FFFFFF1F] rounded-xl border border-[#FFFFFF14]">
      <div className="flex justify-start items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-white/10 animate-pulse" />
        <div className="w-32 h-5 rounded-lg bg-white/10 animate-pulse" />
      </div>
      <div className="w-16 h-7 rounded-lg bg-white/10 animate-pulse" />
    </div>
  );
}

function QuestsDialogItem() {
  return (
    <div className="flex justify-between items-center w-full p-3 bg-[#FFFFFF1F] rounded-xl border box-border border-[#FFFFFF14]">
      <Icon
        icon={ImgDuck.src}
        label={"Join Skate TG channel"}
        iconClass="w-7"
        className="font-[Poppins] font-bold text-sm text-white gap-2"
      />
      <Button
        size="small"
        colors="secondary"
        className="rounded-lg text-black w-16 h-7 font-[Poppins] font-bold text-sm"
      >
        Start
      </Button>
    </div>
  );
}
export default function QuestsDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={open}
      onClose={() => {
        onClose();
      }}
    >
      <div className="font-[EXO2] -mt-6 flex flex-col z-10 gap-6 justify-center items-center pb-4">
        <Image src={ImgBg} alt="" className="absolute top-0.5 left-0 w-full" />
        <h2 className="text-center text-xl leading-[1.75rem] font-bold text-white">
          Skate Quest
          <span className="ml-1 text-sm font-medium">0</span>
          <span className="text-sm font-medium text-white/60">/4</span>
        </h2>
        <p className="text-sm text-white/60 text-center ">
          Bet 1 USDT or more on the 2024 US Election via Skate Passport mini-app
          to be eligible for 0.5% future airdrop from Skate.
        </p>
        <div className="flex flex-col justify-center items-center gap-4 w-full">
          <QuestsDialogSkeleton />
          <QuestsDialogItem />
          <QuestsDialogItem />
          <QuestsDialogItem />
        </div>
        <Button
          colors="secondary"
          className="w-full rounded-2xl text-[#0D0C00] h-12"
        >
          Claim
        </Button>
      </div>
    </Dialog>
  );
}