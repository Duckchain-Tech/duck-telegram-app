"use client";
import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";

import {
  useIsfinished,
  useCollecttion,
  useTomoBind,
  useTomoIsBind,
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
export default function TomoConnect(props: TonConnectType) {
  const { connectName, label, integral, ico, taskId, className } = props;
  const { data: isFinished, mutate: upData } = useIsfinished(taskId);
  const { trigger: collecttion } = useCollecttion();
  const { data } = useTomoIsBind();
  const { trigger: TomoBind } = useTomoBind();
  const [address, setAddress] = useState<string>("");

  const ethereum = window.ethereum;

  const connect = async () => {
    if (!ethereum) return;
    const accounts = await ethereum.request({
      method: "eth_requestAccounts",
    });
    setAddress(accounts[0]);
  };
  const bind = async () => {
    if (!data) {
      await TomoBind({ wallet: address });
    } else {
      await collecttion({ taskId: taskId, walletAddress: address });
    }
    showSucc(`DUCK +${integral}`, 2000, "duck");
    await upData();
  };
  useEffect(() => {
    if (address && isFinished === 1) {
      bind();
    }
  }, [address, isFinished]);
  return (
    <div
      className={twMerge(
        "flex items-center px-3 py-2.5  rounded-xl mt-2 bg-[#D4D4D41F]",
        className
      )}
    >
      <Image src={ico} alt="" className="w-9 rounded-full" />
      <div className="ml-4 w-full font-medium  flex-1 text-sm text-white leading-none ">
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
