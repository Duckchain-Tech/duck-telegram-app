"use client";
import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import { openLink } from "@/utils/share";

// import dayjs from "dayjs";
import TonWeb from "tonweb";

import {
  useAirdrop,
  useBindExchange,
  useUpdataExchange,
  useStakeAirdrop,
  useClaimAirdrop,
  useIsClaim,
} from "@/hooks/api/useAirdrop";
import { useRewordAddress } from "@/hooks/api/useRewordBind";
import { formatNumber } from "@/utils/formatNum";
import { showError, showSucc } from "@/components/Popover/Message";
import { formatAddress } from "@/utils/formatAddress";

import { Icon } from "@/sections/Icon";
import Button from "@/components/Button";
import { Dialog } from "@/components/Popover/Dialog";
// import { TonButton } from "@/sections/WalletButton";
// import ConnectWallet from "@/sections/wallet/index";
import Countdown from "@/components/Countdown/index";

import ImgDuckBlack from "./images/duck_black.svg";
import ImgDuck from "./images/duck.svg";
import ImgCex from "./images/cex_logo.png";
import ImgStake from "./images/boost_logo.png";
import ImgDuckChain from "./images/duck-chain.png";

import ImgStake1 from "./images/cex.png";
import ImgStake2 from "./images/stake.png";
import ImgSuccess from "./images/success_point.svg";
import ImfOffChain from "./images/off_chain.png";
import ImfOffAddress from "./images/off_address.png";
import ImgCexSuccess from "./images/cex_success.png";
import ImgEdit from "./images/edit.svg";
import ImgTip from "./images/tip.svg";

import ImgError from "./images/error.svg";

export function WithdrawalButton() {
  const [show, setShow] = useState<boolean>(false);

  const {
    withdrawalList,
    withdrawalType,
    withdrawalNum,
    setShowWithdrawal,
    setIsEdit,
  } = useAirdrop();

  const { data } = useIsClaim();

  return (
    <div>
      <div className="fixed bottom-[6.7rem] right-6 left-6">
        {withdrawalType === "stake" ? (
          <Button
            className={twMerge(
              "rounded-2xl text-black w-full h-12 flex justify-center gap-2.5",
              withdrawalNum && "flash-button"
            )}
            colors="secondary"
            disabled={!withdrawalNum}
            onClick={() => setShowWithdrawal(true)}
          >
            Boost
          </Button>
        ) : withdrawalType === "duck" ? (
          // <TonButton
          //   onOpen={() => setShow(true)}
          //   onClick={() => setShowWithdrawal(true)}
          //   label="Claim"
          //   walletInclude={["okxTon", "ton"]}
          //   isClaim={data}
          // />
          ""
        ) : (
          <Button
            className="fixed bottom-[6.7rem] rounded-2xl text-black right-6 left-6 h-12 flex justify-center gap-2.5"
            colors="secondary"
            disabled={!withdrawalNum}
            onClick={() => {
              if (!withdrawalList[withdrawalType]?.id) {
                setIsEdit(true);
              }
              setShowWithdrawal(true);
            }}
          >
            {!withdrawalList[withdrawalType]?.id ? (
              `Link ${withdrawalList[withdrawalType]?.name} Exchange ID`
            ) : (
              <div className="flex justify-center items-center gap-1">
                Claim <Image src={ImgDuckBlack} alt="" className="w-6" />{" "}
                {formatNumber(withdrawalNum * 1.2)}
              </div>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
export function WithdrawalList() {
  const {
    setWithdrawalType,
    withdrawalList,
    setShowWithdrawal,
    setIsEdit,
    withdrawalNum,
  } = useAirdrop();

  // const { data } = useExchangeList();

  return (
    <div className="flex flex-col gap-3 mt-3 ">
      {/* <WithdrawalItem
        type="okx"
        icon={ImgCex.src}
        label="Off-Chain Claim"
        withdrawalNum={withdrawalNum * 1.2}
        onClck={() => setWithdrawalType("okx")}
      >
        <WithdrawalItem
          withdrawalNum={withdrawalNum}
          icon={withdrawalList["okx"].logo.src}
          label={
            <>
              <p className="font-bold">
                OKX Exchange
                <span className="ml-2 h-[1.125rem] leading-none px-1.5 font-bold rounded-lg bg-gradient-to-r from-[#FFF363] to-[#FFDC46] text-[#FF7800] text-sm font-[Poppins]">
                  +20%
                </span>
              </p>
              {withdrawalList["okx"].id && (
                <p className="text-xs font-normal mt-1">
                  ID: {withdrawalList["okx"].id}
                </p>
              )}
            </>
          }
          buttonText={withdrawalList["okx"].id ? "Edit" : "Link"}
          className={twMerge(
            "bg-[#191919]",
            !data && "pointer-events-none opacity-50"
          )}
          buttonClick={() => {
            setWithdrawalType("okx");
            setShowWithdrawal(true);
            setIsEdit(true);
          }}
        />
      </WithdrawalItem> */}
      {/* <WithdrawalItem
        type="stake"
        icon={ImgStake.src}
        withdrawalNum={withdrawalNum * 1.35}
        label={
          <>
            <p>Public Mainnet Boost</p>
            <p className="text-white/60 font-normal leading-tight text-xs mt-1">
              Claim on Feb. 5
              <span className="ml-1 h-[1.125rem] px-1.5 font-bold rounded-lg bg-gradient-to-r from-[#FFF363] to-[#FFDC46] text-[#FF7800] text-sm leading-none font-[Poppins]">
                +35%
              </span>
            </p>
          </>
        }
        onClck={() => setWithdrawalType("stake")}
      /> */}

      <WithdrawalItem
        type="duck"
        icon={ImgDuckChain.src}
        label={
          <>
            <p>On-Chain Claim Ended</p>
            <p className="text-white/60 font-normal leading-tight text-xs mt-1">
              The claim period has officially closed.
            </p>
          </>
        }
        withdrawalNum={withdrawalNum}
        onClck={() => setWithdrawalType("duck")}
      />
    </div>
  );
}
export function WithdrawalItem({
  type,
  children,
  label,
  buttonText,
  icon,
  className,
  timestamp,
  withdrawalNum,
  text,
  onClck,
  buttonClick,
}: {
  type?: string;
  children?: React.ReactNode;
  label: React.ReactNode;
  buttonText?: React.ReactNode;
  icon: string;
  className?: string;
  withdrawalNum?: number;
  timestamp?: number;
  text?: React.ReactNode;
  onClck?: () => void;
  buttonClick?: () => void;
}) {
  const { withdrawalType } = useAirdrop();
  return (
    <div
      className={twMerge(
        "p-3 bg-[#191919] rounded-xl w-full cursor-pointer",
        className
        // withdrawalType === type && "border border-[#FFDA00] bg-[#D4D4D41F]",
        // withdrawalType === "stake" && "border-[#FF6003]"
      )}
      onClick={onClck}
    >
      <div className="flex justify-between items-center w-full opacity-60">
        <Icon
          icon={icon}
          label={label}
          iconClass="w-10"
          className="gap-2 font-bold text-sm"
        />
        {/* {buttonText ? (
          <div
            className={twMerge(
              "w-[3.625rem]  h-7 rounded-lg text-sm leading-normal font-bold flex justify-center items-center cursor-pointer",
              buttonText === "Link"
                ? "bg-[#FFDA00] text-black"
                : "bg-white text-black"
              // !withdrawalNum && "pointer-events-none bg-[#999]"
            )}
            onClick={(e: any) => {
              e.stopPropagation();
              buttonClick && buttonClick();
            }}
          >
            {buttonText}
          </div>
        ) : timestamp ? (
          <Countdown
            timestamp={timestamp}
            className="text-[0.625rem] w-6 h-6 rounded"
            splitClassName="mx-0.5"
          />
        ) : text ? (
          text
        ) : (
          <Icon
            icon={ImgDuck.src}
            label={formatNumber(withdrawalNum ?? 0)}
            iconClass="w-5"
            className="text-[#FFDA00] text-sm font-bold"
          />
        )} */}
      </div>
      {children && <div className="flex flex-col gap-2 mt-2">{children}</div>}
    </div>
  );
}
