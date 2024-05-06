"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { useDraw, useMintData } from "@/hooks/api/useEvent";
import { showError } from "@/components/Popover/Message";

import { Dialog } from "@/components/Popover/Dialog";
import { Icon, Token } from "@/sections/Icon";
import Button from "@/components/Button";
import Error from "@/sections/Error";

import ImgSpin_bg from "./images/spin_bg.png";
import ImgReword_bg from "./images/reword_bg.png";
import ImgSpinPoint from "./images/spin_point.png";
import ImgSpinBot from "./images/spin_bot.svg";
import ImgSpinMain from "./images/spin_main.png";

import ImgCongratulate from "./images/congratulate.gif";

export function SpinDialog({
  amount,
  onClose,
  onClick,
}: {
  amount: number;
  onClose: () => void;
  onClick: () => void;
}) {
  const [spin, setSpin] = useState<boolean>(false);
  const { spinNum } = useMintData();

  const { trigger } = useDraw();

  const draw = async () => {
    if (spinNum < amount) return;
    setSpin(true);
    const res = await trigger({ size: amount });
    if (res) {
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          onClick();
          setSpin(false);
          resolve();
        }, 1000);
      });
    } else {
      onClose();
      setSpin(false);
      showError("Spin Error");
    }
  };
  return (
    <div className="relative -mt-7 flex flex-col z-10 justify-center items-center">
      <Image
        src={ImgSpin_bg}
        alt=""
        className="absolute -top-6 left-0 w-[18rem]"
      />
      <h2 className="text-center font-[EXO2] text-2xl font-bold mb-6">
        Spin
        {amount === 1 ? (
          <span className="text-[#FFDA00]"> Once</span>
        ) : (
          <>
            <span className="text-[#FFDA00]"> {amount} </span> Times
          </>
        )}
      </h2>
      <div className="relative flex flex-col items-center">
        <Image
          src={ImgSpinPoint}
          alt=""
          className={twMerge(
            "w-6 -mb-5 relative z-30",
            spin && "animate-bounce"
          )}
        />
        <Image
          src={ImgSpinMain}
          alt=""
          className={twMerge(
            "w-[10rem] h-[10rem] rounded-full relative z-20",
            spin && "animate-spin"
          )}
        />
        <Image
          src={ImgSpinBot}
          alt=""
          className="w-[6.5rem] relative z-10 -mt-4"
        />
      </div>
      <Button
        className="w-full h-14 text-[#0D0C00] rounded-2xl mt-[1.875rem] mb-5"
        colors="secondary"
        onClick={() => draw()}
        disabled={spinNum < amount}
      >
        Confirm
      </Button>
    </div>
  );
}

export function RewordDialog({
  amount,
  onClose,
  onClick,
}: {
  amount: number;
  onClose: () => void;
  onClick: () => void;
}) {
  const { drawList } = useMintData();
  const [show, setShow] = useState<boolean>(true);

  if (!drawList || !drawList?.length)
    return (
      <div className="relative  flex-col flex justify-center items-center -mt-4 pb-8">
        <Error />
        <Button
          className="w-full h-12 text-[#0D0C00] rounded-2xl mt-[1.875rem]"
          colors="secondary"
          onClick={onClick}
        >
          Spin again
        </Button>
      </div>
    );

