"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import { Icon } from "@/sections/Icon";
import Button from "@/components/Button";
import { Dialog } from "@/components/Popover/Dialog";
import Empty from "../Empty";

import { openLink } from "@/utils/share";
import { formatNumber } from "@/utils/formatNum";
import { useAirdrop } from "@/hooks/api/useAirdrop";
// import { useWallet } from "@/sections/wallet/hooks";
import { LinkListType, AirdropDetailType } from "@/hooks/api/useAirdrop";
import { formatAddress } from "@/utils/formatAddress";

import Imgicon_left from "./images/icon_left.svg";
import Imgicon_right from "./images/icon_right.svg";
import ImgGuidepoint from "@/app/assets/images/point_guide.svg";
import ImgAirdrop from "./images/airdrop.svg";
import ImgDuckLink from "./images/duck_link.svg";
import ImgLink1 from "./images/link1.svg";
import ImgLink2 from "./images/link2.svg";
import ImgLink3 from "./images/link3.svg";
import ImgLink4 from "./images/link4.svg";
import ImgLink5 from "./images/link5.svg";
import ImgLink6 from "./images/link6.svg";
import ImgLink_l from "./images/link_l.svg";
import ImgLink_r from "./images/link_r.svg";
import ImgInformation from "./images/information.svg";
import ImgCancel from "./images/cancel.svg";
import ImgPoint from "./images/point.svg";
import ImgAddressLink from "./images/address_link.svg";
import ImgDuck from "./images/duck.svg";
import ImgDown from "./images/down.svg";
import ImgLinkHover from "./images/link_hover.svg";
import ImgLinkBlack from "./images/link_black.svg";

import ImgDuckWallet from "@/sections/wallet/images/wallet.svg";

export function AirLinkList() {
  const router = useRouter();
  const { airdropStep } = useAirdrop();
  const linkList = [
    {
      label: <div>Invite Your Friends</div>,
      href: "/friends",
      icon: ImgLink5,
      buttonText: "Go",
    },

    {
      label: (
        <div>
          Explore <span className="text-[#FFDA00]">DuckChain Star</span>
        </div>
      ),
      href: "/star",
      icon: ImgLink2,
      buttonText: "Go",
    },
  ];
  return (
    <div className="mt-3">
      <div className="text-center font-bold text-lg leading-[1.625rem] mb-2">
        <AirTokenTitle>
          <p className="font-bold text-base pt-1.5">
            Keep Exploring to <br />
            Earn Future Rewards
          </p>
        </AirTokenTitle>
      </div>
      <div className="flex flex-col gap-2 z-20 relative">
        <Image
          src={ImgDuckLink}
          alt=""
          className="absolute -top-[2rem] left-3"
        />
        {linkList.map((item, index) => {
          return (
            <div
              className="flex justify-between items-center p-3 rounded-xl bg-[#191919] relative z-20"
              key={index}
              onClick={() =>
                item.href.includes("https://")
                  ? openLink(item.href)
                  : router.push(item.href)
              }
            >
              <Icon
                icon={item.icon.src}
                label={item.label}
                iconClass="w-10"
                className="text-sm font-bold gap-2"
              />
              <Button
                colors={item.buttonText === "Verify" ? "secondary" : "threeTh"}
                className="h-7 w-[3.625rem] flex justify-center m-0 px-0 items-center rounded-lg text-sm text-black"
              >
                {item.buttonText}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function AirTokenGuide({ onClick }: { onClick: () => void }) {
  return (
    <div
      className="flex justify-end items-center relative z-20 gap-1 cursor-pointer"
      onClick={onClick}
    >
      <Image src={ImgAirdrop} alt="" className="w-4" />
      <span className="text-[#FFDA00] text-sm font-semibold leading-none border-b border-[#FFDA00]">
        Airdrop Guide
      </span>
      <Image src={ImgGuidepoint} alt="" className="w-4" />
    </div>
  );
}
export function AirTokenTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full">
      <Image src={Imgicon_left} alt="" className="absolute top-0 -left-1.5" />
      <Image src={Imgicon_right} alt="" className="absolute top-0.5 -right-1" />
      <div className="flex flex-col gap-2 items-center">{children}</div>
    </div>
  );
}

