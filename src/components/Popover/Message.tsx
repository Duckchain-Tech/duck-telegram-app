"use client";

import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";

import { twMerge } from "tailwind-merge";

import show from "./show";

import ImgSuccess from "./images/success.svg";
import ImgError from "./images/error.svg";
import ImgWarn from "./images/warrn.svg";
import ImgDuck from "./images/duck_icon.svg";
import ImgStar from "@/app/(home)/star/images/star.svg";
import ImgEgg from "@/app/assets/images/egg.svg";
import ImgAIQ from "@/app/assets/images/aiq.png";

interface MessageType {
  open?: boolean;
  status?: "succ" | "warn" | "error" | "tip";
  className: string;
  tips?: React.ReactNode;
  delay?: number;
  onClose?: () => void;
  icoType?: "egg" | "duck" | "star" | "AIQ" | null;
}

export function Message(props: MessageType) {
  const {
    open,
    status,
    onClose,
    delay = 2000,
    tips,
    icoType,
    className,
  } = props;

  const [show, setShow] = useState<boolean>(false);
  const timer = useRef<NodeJS.Timeout>();

  const handleClose = () => {
    setShow(false);
    onClose?.();
  };

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);

    if (open) setShow(open);

    if (open && delay) {
      timer.current = setTimeout(() => {
        handleClose();
      }, delay);
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [open, delay]);

  return (
    <div
      className={twMerge(
        "pointer-events-none font-medium  scale-0 gap-1  fixed top-8 right-4 left-4 z-50 flex  justify-center rounded-xl px-3 py-2.5  bg-black",
        show && "scale-100",
        className
      )}
    >
      <Image
        src={
          status === "succ"
            ? ImgSuccess
            : status === "error"
              ? ImgError
              : ImgWarn
        }
        alt=""
        className={"w-6"}
      />
      <div className="break-words font-bold flex justify-start items-center">
        <Image
          src={
            icoType === "egg"
              ? ImgEgg
              : icoType === "star"
                ? ImgStar
                : icoType === "AIQ"
                  ? ImgAIQ
                  : ImgDuck
          }
          alt=""
          className={twMerge("w-6 hidden mr-1", icoType && "block")}
        />
        {tips}
      </div>
    </div>
  );
}

export function showTips(tips?: React.ReactNode, delay?: number) {
  return show(<Message className="" status="tip" open tips={tips} />, delay);
}

export function showSucc(
  tips?: React.ReactNode,
  delay?: number,
  icoType?: "egg" | "duck" | "star" | "AIQ" | null
) {
  return show(
    <Message
      open
      status="succ"
      className="bg-[#009726] text-white"
      tips={tips}
      icoType={icoType}
    />,
    delay
  );
}

export function showWarn(tips?: React.ReactNode, delay?: number) {
  return show(
    <Message
      open
      status="warn"
      className="bg-[#FFDA00] text-black"
      tips={tips}
    />,
    delay
  );
}

export function showError(tips?: React.ReactNode, delay?: number) {
  return show(
    <Message
      open
      status="error"
      className="bg-[#EC5A5A] text-white"
      tips={tips}
    />,
    delay
  );
}

export default Message;
