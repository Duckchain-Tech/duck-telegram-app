"use client";
import { use, useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

import { openLink } from "@/utils/share";
import { formatNumber, formatFixed } from "@/utils/formatNum";
import { formatAddress } from "@/utils/formatAddress";
import { useMintData } from "@/hooks/api/useEvent";
// import { useWallet, useDisconnect } from "@/sections/wallet/hooks";
import { showError, showSucc } from "@/components/Popover/Message";

import {
  useIsoPayStar,
  IsoItemtype,
  useIsoReword,
  useIso,
  useConsumed,
  useIsoStarProgress,
  useCollectIso,
} from "@/hooks/api/useIso";
import { useBalance } from "@/hooks/api/useEvent";
// import useTransfor from "@/hooks/useTransfor";
// import useAAOption from "@/hooks/useAAOption";

import { Icon } from "../Icon";
import Button from "@/components/Button";
// import ConnectWallet from "@/sections/wallet/index";
import { Dialog } from "@/components/Popover/Dialog";
import Popconfirm from "@/sections/Popconfirm";

import ImgProject from "./images/project_logo.png";
import ImgStar from "@/app/(home)/star/images/star.svg";
import ImgTestStar from "@/app/(home)/star/images/testStar.svg";
import ImgSuccess from "@/app/(home)/quests/task/images/success.svg";
import ImgLoginOut from "./images/login_out.svg";
import ImgWin from "./images/win.svg";
import ImgLoss from "./images/loss.svg";
import ImgStar1 from "@/app/(home)/star/images/star1.svg";
import ImgTip from "./images/tip.svg";
import ImgTipError from "./images/error_tip.svg";
import ImgTicket from "./images/ticket.svg";
import ImgExchange from "./images/exchange.svg";

function ISOSetionState({ state }: { state: number }) {
  const stateArr = [
    { type: "Closed", color: "#A5A5A5" },
    { type: "Up-Coming", color: "#FFDA00" },
    { type: "On-Going", color: "#52C41A" },
  ];
  return (
    <div
      className={twMerge(
        "font-[Poppins] cursor-pointer text-xs px-3 py-1 bg-[#2A3625] text-[#52C41A] rounded-full flex justify-center items-center gap-1",
        `text-[${stateArr[state - 1]?.color}]`
      )}
    >
      <div
        className="w-2 h-2 rounded-full"
        style={{ background: `${stateArr[state - 1]?.color}` }}
      />
      <span>{stateArr[state - 1]?.type}</span>
    </div>
  );
}

export function IsoDetailMask({
  children,
  icon,
  label,
}: {
  icon: StaticImageData;
  label: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="iso_detail_item p-3">
      <Icon
        icon={icon.src}
        label={label}
        className="font-bold text-base gap-2"
        iconClass="w-[1.125rem]"
      />

      {children}
    </div>
  );
}
export function ISOSetionHeader({
  className,
  isStar,
  isoItem,
}: {
  className?: string;
  isStar?: boolean;
  isoItem: IsoItemtype;
}) {
  const router = useRouter();
  return (
    <div className={twMerge("flex flex-col gap-2 font-[EXO2]", className)}>
      <div className="flex justify-between items-start">
        <div className="flex justify-start items-start gap-2.5">
          {isoItem?.logo ? (
            <>
              <img src={isoItem?.logo} className="w-14" alt="" />
              <div className="flex flex-col justify-between items-start gap-2">
                <h2 className="text-xl leading-tight font-bold max-w-[9rem]">
                  {isoItem.name}
                </h2>
                <div className="flex justify-start items-center gap-2">
                  {isoItem.social_media.map((item, index) => {
                    return (
                      <img
                        key={index}
                        src={item.icon}
                        alt=""
                        className="w-5 cursor-pointer select-none"
                        onClick={() => openLink(item.href)}
                      />
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-14 h-14 rounded-full bg-white/10 animate-pulse" />
              <div className="flex flex-col justify-between items-start gap-2">
                <div className="w-16 h-7 animate-pulse bg-white/10 rounded-lg" />
                <div className=" w-4 h-4 animate-pulse bg-white/10 rounded-full" />
              </div>
            </>
          )}
        </div>
        <div className="flex flex-col justify-start items-end gap-2">
          <ISOSetionState state={isoItem.state} />
          {isStar && (
            <Button
              disabled={!isoItem.iso_id}
              colors="secondary"
              className="h-7 rounded-lg flex justify-center items-center m-0 text-black p-0 w-16 text-sm font-[Poppins]"
              onClick={() => router.push(`/iso-detail?id=${isoItem.iso_id}`)}
            >
              Join
            </Button>
          )}
        </div>
      </div>
      {isoItem?.information ? (
        <p className="font-medium text-sm text-white/60">
          {isoItem.information}
        </p>
      ) : (
        <div className="w-full h-5 animate-pulse bg-white/10 rounded" />
      )}
    </div>
  );
}
export function IsoEchangeTicket({ isHidden = false }: { isHidden?: boolean }) {
  const { isTicket, setIsTicket } = useIso();
  return (
    <div
      className="flex justify-center items-center gap-1 px-3 py-1 bg-[#FFFFFF14] rounded-full cursor-pointer"
      onClick={() => setIsTicket(!isTicket)}
    >
      <Image src={ImgExchange} alt="" className="w-[0.875rem]" />
      {!isHidden && (
        <Image src={!isTicket ? ImgTicket : ImgStar} alt="" className="w-4" />
      )}
    </div>
  );
}
export function ISOSetionProgress({
  className,
  progress,
  total,
  price,
}: {
  className?: string;
  progress: number;
  total: number;
  price: number;
}) {
  const { isTicket } = useIso();
  return (
    <div className={twMerge("flex flex-col gap-2", className)}>
      <div className="flex justify-between items-center">
        <div className="flex justify-start gap-2 items-center ">
          <span>Progress</span>
          <IsoEchangeTicket />
        </div>
        <div className="flex justify-end items-center gap-1 font-semibold text-xs">
          <Icon
            icon={isTicket ? ImgTicket.src : ImgStar.src}
            label={
              <p className="font-semibold">
                {progress ? formatNumber(progress / (isTicket ? price : 1)) : 0}
                <span className="text-white/60 font-normal">
                  /{total ? formatNumber(total / (isTicket ? price : 1)) : 0}
                </span>
              </p>
            }
            iconClass="w-4"
            className="flex-row-reverse items-start"
          />
          {isTicket ? "Tickets" : "Star"}
        </div>
      </div>
      {total ? (
        <div
          className={twMerge(
            "h-2 w-full bg-[#FFFFFF14]  rounded-full  overflow-hidden"
          )}
        >
          <div
            className="bg-[#FFDA00] h-full rounded-full flex justify-center items-center"
            style={{ width: `${(progress / total) * 100}%` }}
          />
        </div>
      ) : (
        <div className="h-2 w-full bg-white/10 animate-pulse  rounded-full" />
      )}
    </div>
  );
}
export function IsoText({
  label,
  value,
  tip,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  tip?: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-center font-[EXO2] text-sm leading-tight">
      <div className="text-white/60 flex justify-start gap-0.5">
        {label}{" "}
        {tip && (
          <Popconfirm label={tip}>
            <Image
              src={ImgTip}
              alt=""
              className="w-4 cursor-pointer select-none"
            />
          </Popconfirm>
        )}
      </div>
      {value ? (
        <div>{value}</div>
      ) : (
        <div className="w-14 h-4 bg-white/10 animate-pulse rounded" />
      )}
    </div>
  );
}
export function IsoTestCard({
  label,
  value,
  className,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="h-14 bg-[#FFFFFF14] text-sm leading-[1rem] rounded-lg flex flex-col gap-2 items-center justify-center">
      <div
        className={twMerge(
          "text-white/60 underline decoration-dashed",
          className
        )}
      >
        {label}
      </div>
      {value ? (
        value
      ) : (
        <div className="w-12 h-4 bg-white/10 animate-pulse rounded" />
      )}
    </div>
  );
}
