"use client";
import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";

import { twMerge } from "tailwind-merge";

import { useTonAddress, useTonConnectUI } from "@tonconnect/ui-react";

import {
  useBitgetBind,
  useBitgetIsBind,
  useBinanceBind,
  useBinanceIsBind,
  useSafepalBind,
  useSafepalIsBind,
  useIsfinished,
  useCollecttion,
  useOkxBind,
  useOkxIsBind,
} from "./hooks";
import { showSucc } from "@/components/Popover/Message";

import Button from "@/components/Button";
import { Icon } from "@/sections/Icon";

import ImgSuccess from "./images/success.svg";
import ImgDuckToken from "@/app/assets/images/duck_token.svg";

interface TonConnectType {
  connectName: string;
  label: string;
  integral: string;
  ico: StaticImageData;
  taskId: string;
  className?: string;
}
export default function TonConnect(props: TonConnectType) {
  const { connectName, label, integral, ico, taskId, className } = props;
  const [isTrue, setIsTrue] = useState<boolean>(false);
  const { data: isFinished, mutate: upData } = useIsfinished(taskId);
  const { trigger: collecttion } = useCollecttion();
  const { data } =
    connectName === "bitgetTonWallet"
      ? useBitgetIsBind()
      : connectName === "okxTonWallet"
        ? useOkxIsBind()
        : connectName === "binanceWeb3TonWallet"
          ? useBinanceIsBind()
          : useSafepalIsBind();
  const { trigger: BitgetBind } = useBitgetBind();
  const { trigger: SafepalBind } = useSafepalBind();
  const { trigger: OkxBind } = useOkxBind();
  const { trigger: BinanceBind } = useBinanceBind();

  const [tonConnectUI] = useTonConnectUI();
  const address = useTonAddress();

  const connect = async () => {
    if (!connectName) return;
    if (address) {
      await tonConnectUI.disconnect();
    }
    setIsTrue(true);
    // await tonConnectUI.openModal();
    await tonConnectUI.openSingleWalletModal(connectName);
  };
  const bind = async () => {
    if (!data) {
      if (connectName === "bitgetTonWallet") {
        await BitgetBind({ wallet: address });
        await tonConnectUI.disconnect();
      } else if (connectName === "safepalwallet") {
        await SafepalBind({ wallet: address });
        await tonConnectUI.disconnect();
      } else if (connectName === "okxTonWallet") {
        await OkxBind({ wallet: address });
        await tonConnectUI.disconnect();
      } else if (connectName === "binanceWeb3TonWallet") {
        await BinanceBind({ wallet: address });
        await tonConnectUI.disconnect();
      }
    } else {
      await collecttion({ taskId: taskId, walletAddress: address });
    }

    showSucc(`DUCK +${integral}`, 2000, "duck");
    await upData();
  };
  useEffect(() => {
    if (isTrue && address) {
      bind();
    }
  }, [address]);
  useEffect(() => {
    if (address) {
      tonConnectUI.disconnect();
    }
  }, []);
  return (
    <div
      className={twMerge(
        "flex items-center px-3 py-2.5  rounded-xl mt-2 bg-[#D4D4D41F]",
        className
      )}
    >
      <Image src={ico} alt="" className="w-9 rounded-full" />
      <div className="ml-4 w-full  flex-1 text-sm text-white leading-none font-medium ">
        <p>{label}</p>
        <Icon
          icon={ImgDuckToken.src}
          label={`+${integral}`}
          className="text-[#FFDA00] font-bold text-base mt-1"
          iconClass="w-5"
        />
      </div>
      {isFinished && isFinished === 2 ? (
        <Image src={ImgSuccess} alt="" className="w-10" />
      ) : (
        <Button
          size="small"
          loadingClass="w-5"
          className="rounded-lg w-[3.625rem] pb-0.5 h-7  bg-white"
          onClick={() => connect()}
        >
          <span className="font-bold font-[Poppins] text-sm text-[#0D0C00]">
            Go
          </span>
        </Button>
      )}
    </div>
  );
}
