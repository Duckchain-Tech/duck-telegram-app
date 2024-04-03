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

