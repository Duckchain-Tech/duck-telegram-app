"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { useMintData, EventInfoType } from "@/hooks/api/useEvent";
import { useInfo, useQuackData } from "@/hooks/api/useInfo";
import { useCard } from "@/hooks/api/useCard";
import useExperienceInfo from "@/hooks/api/useExperience";

import Button from "@/components/Button";
import { Token } from "@/sections/Icon";
import Clipboard from "@/components/Clipboard";
import { Icon } from "@/sections/Icon";
import { TipInfo } from "@/sections/LeverItem";
import ProgressExpriences from "@/sections/ProgressExprience";
// import AIQ from "@/sections/AiQ";

// import { useWallet, useDisconnect } from "@/sections/wallet/hooks";

import { formatAddress } from "@/utils/formatAddress";
import { formatFixed, formatNumberStr } from "@/utils/formatNum";
import getLevel, { getInfoData, LevelNewType } from "@/utils/formatLever";
import { openLink } from "@/utils/share";

import ImgEgg from "@/app/assets/images/egg.svg";
import ImgDuck from "@/app/assets/images/duck_token.svg";
import ImgCopyWhite from "../images/copy_white.svg";
import ImgLoginOut from "../images/login_out.svg";
import ImgTestStar from "@/app/(home)/star/images/testStar.svg";
import ImgTon from "../images/ton.svg";

import ImgWallet from "@/sections/wallet/images/wallet.svg";

function Wallet() {
  // const { address, wallet, walletList } = useWallet();
  const [show, setShow] = useState<boolean>(false);
  // const { openWallet } = useAuthCore();
  // const { getDisconnect } = useDisconnect();

  // const disConnect = async () => {
  //   await getDisconnect();
  // };
  return (
    <div className="flex font-[EXO2] w-full justify-start items-center gap-2">
      {/* {address ? (
        <>
          <Token
            icon={walletList[wallet].ico.src}
            className="px-3 py-2 flex-grow tracking-wider text-sm bg-white/10 border border-white/10 rounded-lg"
            name={formatAddress({ address: address, slices: [7, 7] })}
            iconClass="w-4"
            onClick={() => {
              if (wallet === "duck") {
                // openWallet({ windowSize: "large", topMenuType: "close" });
              }
            }}
          />
          <Clipboard text={address} tip="Address copied to clipboar">
            <div className="w-[3.75rem] h-[2.125rem] cursor-pointer flex justify-center items-center rounded-lg bg-white/10 border border-white/10">
              <Image src={ImgCopyWhite} alt="" className="w-5" />
            </div>
          </Clipboard>

          <div
            className="w-[3.75rem] h-[2.125rem] cursor-pointer flex justify-center items-center rounded-lg bg-white/10 border border-white/10"
            onClick={() => disConnect()}
          >
            <Image src={ImgLoginOut} alt="" className="w-5" />
          </div>
        </>
      ) : ( */}
      <Button
        className="p-0 text-black w-full rounded-lg h-8 "
        colors="secondary"
        onClick={() => setShow(true)}
      >
        <Token
          // icon={walletList[wallet].ico.src}
          icon={ImgWallet}
          className="flex justify-center items-center text-sm"
          name="Connect Wallet"
          iconClass="w-4"
        />
      </Button>
      {/* )} */}
      {/* <ConnectWallet
        show={show}
        onClose={() => setShow(false)}
        walletInclude={["duck", "tomo", "okx"]}
      /> */}
    </div>
  );
}

function UserInfo() {
  const { data: info } = useInfo();
  const { data: card } = useCard();
  const { data: experience } = useExperienceInfo();

  // const { trigger: bindCode } = useBindCode();

  const { decibel } = useQuackData();

  const lever: LevelNewType = useMemo(() => {
    return getLevel(
      experience?.duckEp ?? 0,
      experience?.level ?? 1,
      experience?.nextLevelEp ?? 600
    );
  }, [experience]);
  // useEffect(() => {
  //   if (Telegram.WebApp.initDataUnsafe.start_param && info && !info?.hasInviter)
  //     bindCode({ inviteCode: Telegram.WebApp.initDataUnsafe.start_param });
  // }, [Telegram.WebApp.initDataUnsafe, info]);
  const infoData = useMemo(() => {
    return getInfoData(card ? card?.profession : "");
  }, [card]);
  return (
    <div className="">
      <div className="flex justify-start items-start gap-3 w-full">
        {card ? (
          <Image src={infoData} alt="" className="w-[3.75rem] h-[3.75rem]" />
        ) : (
          <div className="w-[3.75rem] h-[3.75rem] rounded-full  bg-white/10 animate-pulse" />
        )}

        <div className="flex flex-col justify-center items-start gap-2">
          {card ? (
            <div className="flex flex-col gap-2 ">
              <div className="flex justify-start gap-2 items-end">
                <span className="font-bold text-xl max-w-40 truncate">
                  {card?.duckName}
                </span>
                <span className="font-light font-[EXO2Itaic] leading-[1.5rem]">
                  #{info?.cardId}
                </span>
              </div>
              <div className="flex justify-start flex-wrap items-center gap-1">
                <Icon
                  label={formatNumberStr(info?.eggs ?? 0)}
                  icon={ImgEgg.src}
                  className="text-[0.625rem] bg-[#FF7800] text-black gap-0.5 font-bold rounded-2xl px-1.5  py-0.5 leading-[1rem]"
                  iconClass="w-4 h-4 select-none"
                />
                <Icon
                  label={formatNumberStr(decibel ?? 0)}
                  icon={ImgDuck.src}
                  className="font-bold text-[0.625rem] text-black bg-[#FFDA00] rounded-2xl px-1.5  py-0.5 leading-[0.5rem]"
                  iconClass="w-4 h-4 select-none"
                />
                {/* <AIQ /> */}
                <TipInfo
                  lever={lever.level}
                  leverBg={lever.tipInfoIco}
                  tipColor={lever.tipColor}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex justify-start items-center h-7 gap-2">
                <div className="h-5 w-12 bg-white/10 animate-pulse rounded-full" />
                <div className="h-5 w-8 bg-white/10 animate-pulse rounded-full" />
              </div>
              <div className="flex justify-start items-center h-5 gap-2">
                <div className="w-14 h-5 rounded-full bg-white/10 animate-pulse" />
                <div className="w-14 h-5 rounded-full bg-white/10 animate-pulse" />
                <div className="w-14 h-5 rounded-full bg-white/10 animate-pulse" />
              </div>
            </div>
          )}
        </div>
      </div>
      <ProgressExpriences
        experience={experience}
        className="mb-3"
        bgClass="bg-white/20"
        textClass="text-[#666666]"
      />
      {/* <Wallet /> */}
    </div>
  );
}
function TokenBox({
  address,
  tonBalance,
  srarBalance,
  eventInfo,
}: {
  address: string;
  tonBalance: number;
  srarBalance: number;
  eventInfo: EventInfoType | undefined;
}) {
  const router = useRouter();
  return (
    <div className="grid text-xs grid-cols-5 gap-3 p-3 text-white/80 rounded-xl border border-white/10 mt-2">
      <div className="border-r col-span-3 border-white/10 ">
        <div>Balance</div>
        <div className="grid mt-1.5 grid-cols-2 items-center overflow-hidden">
          <div className="flex flex-col gap-1.5">
            <Token
              icon={ImgTestStar.src}
              name={
                address ? (
                  formatFixed(srarBalance)
                ) : (
                  <div className="w-10 h-[1.125rem] bg-white/10 animate-pulse rounded" />
                )
              }
              className="font-semibold items-end text-sm gap-1 text-[#FFDA00]"
              iconClass="w-4"
            />
            <span
              className="border-b w-fit border-white/60 text-white/60 cursor-pointer"
              onClick={() => router.push("/star")}
            >{`Deposit >`}</span>
          </div>
          <div className="flex flex-col  gap-1.5">
            <Token
              icon={ImgTon.src}
              name={
                address ? (
                  formatFixed(tonBalance)
                ) : (
                  <div className="w-10 h-[1.125rem] bg-white/10 animate-pulse rounded" />
                )
              }
              className="font-semibold text-sm gap-1  text-[#FFDA00]"
              iconClass="w-4"
            />
            <span
              className="border-b  w-fit border-white/60 text-white/60 cursor-pointer"
              onClick={() =>
                openLink("https://t.me/DuckChain_Bridge_bot/bridge")
              }
            >{`Bridge >`}</span>
          </div>
        </div>
      </div>

      <div className="col-span-2">
        <div>Total Consumption</div>
        <Token
          icon={ImgTestStar.src}
          name={
            eventInfo ? (
              eventInfo?.drawInfo?.consumeStar
            ) : (
              <div className="w-10 h-[1.125rem] bg-white/10 animate-pulse rounded" />
            )
          }
          className="font-semibold  items-end mt-1.5 text-sm gap-1  text-[#FFDA00]"
          iconClass="w-4"
        />
      </div>
    </div>
  );
}
export default function EventHeader({
  eventInfo,
}: {
  eventInfo: EventInfoType | undefined;
}) {
  return (
    <div className="px-6 mt-6">
      <UserInfo />
    </div>
  );
}
