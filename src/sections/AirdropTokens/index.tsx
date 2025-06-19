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

export function AirTip({
  show,
  onClick,
  label,
}: {
  show: boolean;
  onClick: () => void;
  label: React.ReactNode;
}) {
  return (
    <div
      className={twMerge(
        "border-[#FFDA00] text-center z-30 bg-[#0D0C00]/80 border fixed top-3 left-4 right-4 rounded-2xl py-3 px-6 text-sm font-bold leading-[1.375rem]",
        show ? "block" : "hidden"
      )}
    >
      <div className="relative">
        <Image
          src={ImgCancel}
          alt=""
          className="absolute -right-7 -top-5 w-6 cursor-pointer"
          onClick={onClick}
        />
        {label}
      </div>
    </div>
  );
}
export function AirLink({
  data,
  onClick,
}: {
  data: LinkListType | undefined;
  onClick: () => void;
}) {
  const [show, setShow] = useState<boolean>(false);

  return (
    <>
      <div
        className="relative border rounded-[0.375rem] py-3 my-3 bg-[#FFDA0033] border-[#FFDA00B2] cursor-pointer"
        onClick={() => setShow(true)}
      >
        <Image src={ImgLink_l} alt="" className="absolute left-0 top-2.5" />
        <Image src={ImgLink_r} alt="" className="absolute right-0 top-1" />
        <div className="flex justify-center items-center">
          <Image src={ImgAddressLink} alt="" className="w-[1.125rem]" />
          <p className="text-base leading-none ml-1 mr-0.5">
            <span className="text-[#FFDA00] font-bold mr-1">
              {data?.total ?? 0}
            </span>
            DuckChain Address(es) Linked
          </p>
          <Image src={ImgPoint} alt="" className="w-[1.125rem]" />
        </div>
      </div>
      <AirLinkDiaglo
        show={show}
        onClose={() => setShow(false)}
        onClck={onClick}
        linkList={data}
      />
    </>
  );
}
export function AirLinkDiaglo({
  show,
  onClose,
  onClck,
  linkList,
}: {
  show: boolean;
  onClose: () => void;
  onClck: () => void;
  linkList: LinkListType | undefined;
}) {
  // const { walletList } = useWallet();
  // const showWallet = () => {
  //   onClck();
  //   onClose();
  // };
  return (
    <Dialog open={show} isHiddenClose={true}>
      <div className="flex flex-col gap-6 pb-4">
        <Icon
          icon={ImgLinkHover.src}
          label={
            <p>
              <span className="text-[#FFDA00]">{linkList?.total ?? 0} </span>
              Linked DuckChain Address(es)
            </p>
          }
          iconClass="w-6"
          className="font-bold text-xl"
        />
        <div className="bg-[#0D0C00] px-3 py-4 rounded-lg overflow-y-auto overflow-x-hidden max-h-[15rem] flex flex-col gap-2">
          {linkList && linkList?.data?.length ? (
            linkList?.data.map((item, index) => {
              return (
                <div
                  className="flex justify-between items-center bg-[#191919] p-3 rounded-lg"
                  key={index}
                >
                  <Icon
                    icon={ImgDuckWallet.src}
                    label={
                      <div>
                        <p className="font-bold">
                          {formatAddress({ address: item.address })}
                        </p>
                        <p className="text-sm text-white/60">DUCK</p>
                      </div>
                    }
                    iconClass="w-8 rounded-full"
                    className="font-normal text-sm gap-2  "
                  />
                  <Icon
                    icon={ImgDuck.src}
                    label={formatNumber(item.claimable)}
                    iconClass="w-5"
                    className="text-[#FFDA00] text-sm   font-bold py-1 px-3 rounded-full bg-[#2A2A2A]"
                  />
                </div>
              );
            })
          ) : (
            <Empty />
          )}
        </div>
        <div className="flex gap-4 flex-col">
          {/* <Button
            className="text-black rounded-2xl w-full h-12 flex justify-center items-center"
            colors="secondary"
            onClick={() => showWallet()}
          >
            <Icon
              icon={ImgLinkBlack.src}
              label="Link More"
              iconClass="w-4"
              className="gap-2"
            />
          </Button> */}
          <Button
            className="text-white rounded-2xl w-full h-12 bg-[#FFFFFF29]"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
export function AirText({
  label,
  value,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-center font-[EXO2] text-sm leading-[1.25rem]">
      <div className="flex justify-start items-center gap-1">{label}</div>
      {value ? (
        <div className="font-bold flex justify-start items-center gap-1">
          {value}
        </div>
      ) : (
        <div className="h-5 w-10 rounded bg-white/10 animate-pulse" />
      )}
    </div>
  );
}
export function AirAssetsList({
  data,
}: {
  data: AirdropDetailType | undefined;
}) {
  const [unclaimedDetail, setUnclaimedDetail] = useState<boolean>(false);
  const [claimedDetail, setClaimedDetail] = useState<boolean>(false);

  return (
    <div className="airAssets p-3 border-[#FFFFFF14] border rounded-lg flex flex-col gap-2">
      <AirText
        label={
          <>
            <span>Unclaimed</span>
            <Icon
              icon={ImgDown.src}
              label=""
              iconClass={twMerge("w-2.5", claimedDetail && "-rotate-180")}
              className="text-white/60 flex-row-reverse text-xs cursor-pointer"
              onClick={() => setClaimedDetail(!claimedDetail)}
            />
          </>
        }
        value={
          data ? (
            <Icon
              icon={ImgDuck.src}
              label={formatNumber(data?.unclaimed.total ?? 0)}
              iconClass=""
              className="text-[#FFDA00]"
            />
          ) : (
            ""
          )
        }
      />
      {data && claimedDetail && (
        <div className="py-2 px-3 bg-[#FFFFFF0A] rounded-lg">
          <div className="flex flex-col gap-2">
            <AirText
              label={
                <p className="font-medium leading-[1.375rem]">Claimable</p>
              }
              value={formatNumber(data?.unclaimed.claimable ?? 0)}
            />
            <AirText
              label={
                <p className="font-medium leading-[1.375rem]">
                  Available at Public Mainnet
                </p>
              }
              value={formatNumber(data?.unclaimed.available_at_public ?? 0)}
            />
          </div>
        </div>
      )}
      <AirText
        label={
          <>
            <span>Claimed</span>
            <Icon
              icon={ImgDown.src}
              label=""
              iconClass={twMerge("w-2.5", unclaimedDetail && "-rotate-180")}
              className="text-white/60 flex-row-reverse text-xs cursor-pointer"
              onClick={() => setUnclaimedDetail(!unclaimedDetail)}
            />
          </>
        }
        value={
          data ? (
            <Icon
              icon={ImgDuck.src}
              label={formatNumber(data?.claimed.total ?? 0)}
              iconClass=""
              className="text-[#FFDA00]"
            />
          ) : (
            ""
          )
        }
      />
      {data && data?.claimed?.claimed_list?.length > 0 && unclaimedDetail && (
        <div className="py-2 px-3 bg-[#FFFFFF0A] rounded-lg">
          {data?.claimed.claimed_list.map((item, index) => {
            return (
              <AirText
                key={index}
                label={item.claimName ?? ""}
                value={formatNumber(item.claimTotal ?? 0)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
