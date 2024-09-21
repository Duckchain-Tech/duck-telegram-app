"use client";
import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";

import Modal from "@/sections/Modal";
import { Dialog } from "@/components/Popover/Dialog";
import { Icon } from "../Icon";
import Button from "@/components/Button";

import { showError, showSucc } from "@/components/Popover/Message";

import { useCollect, useCollectAIQ, useCollectPaw } from "./hooks";
import { useInfo } from "@/hooks/api/useInfo";

import ImgDuck from "./images/duck.svg";

import ImgPartner_bg from "./images/partner_bg.png";
import ImgPartner_air from "./images/partner_air.png";
import ImgEgg from "./images/eggs.svg";
import ImgAnd from "./images/and.svg";
import ImgSpin from "./images/spin.svg";

export function PartnerAirModal({
  isFinally,
  onClick,
}: {
  isFinally: number | undefined;
  onClick: () => void;
}) {
  const [show, setShow] = useState<boolean>(true);
  const { trigger } = useCollect();
  const { mutate } = useInfo();
  const collect = async () => {
    const res = await trigger({ taskId: 1 });
    if (res) {
      onClick();
      setShow(false);
      showSucc("Collect successfully");
      mutate();
    }
  };
  if (isFinally === undefined || isFinally === 1) return <></>;
  return (
    <Dialog open={show} onClose={() => setShow(false)}>
      <div className="-mt-6">
        <h2 className="text-center text-lg mb-6 leading-[1.375rem]  font-bold">
          Ton Ecosystem User Rewards
        </h2>
        <p className="text-center mb-2 text-sm leading-[1.375rem] text-white/60">
          <span className="text-[#FFDA00]">For a limited time,</span> loyal TON
          users can <span className="text-[#FFDA00]">claim EGG rewards</span>,
          that can be exchanged for{" "}
          <span className="text-[#FFDA00]">future airdrops.</span>
        </p>
        <Image src={ImgPartner_air} alt="" className="w-full" />
        <div className="flex justify-center items-center gap-1 mb-8">
          <Icon
            icon={ImgEgg.src}
            className=" font-bold text-[1.75rem]"
            iconClass="w-[2.25rem]"
            label="EGG"
          />
          <Icon
            icon={ImgAnd.src}
            className="font-bold text-[1.75rem]"
            iconClass="w-4 pt-1"
            label={10}
          />
        </div>
        <Button
          className="w-full mb-6 rounded-2xl text-lg text-[#0D0C00] h-14 "
          colors="secondary"
          onClick={() => collect()}
        >
          Collect
        </Button>
      </div>
    </Dialog>
  );
}
export default function PartnerModal({
  onClick,
  isFinally,
  taskId,
  egg,
  ico,
  label,
  contont,
}: {
  onClick: () => void;
  isFinally: number | undefined;
  taskId: number;
  egg: number;
  ico: StaticImageData;
  label: string;
  contont: string;
}) {
  const [show, setShow] = useState<boolean>(true);
  const { mutate } = useInfo();
  // const { trigger } = useCollectAIQ();
  const goEarn = async () => {
    if (isFinally === 0) {
      // const res = await trigger({ taskId });
      // if (res) {
      //   await mutate();
      //   showSucc("Earn successfully");
      //   setShow(false);
      //   onClick();
      // } else {
      //   showError("Earn Failed");
      // }
    } else {
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          setShow(false);
          onClick();
          resolve();
        }, 1000);
      });
    }
  };
  return (
    <Modal open={show} onClose={() => setShow(false)} className="w-[17.25rem]">
      <div className="relative w-[17.25rem] font-[EXO2]">
        <Image
          src={ImgPartner_bg}
          alt=""
          className="w-[17.25rem] absolute -top-7 z-10 left-0"
        />
        <div className="w-full relative z-20 flex flex-col justify-center">
          <h2 className="text-center text-lg leading-[1.375rem] text-[#FFDA00] font-bold  mt-2 mb-7">
            Welcome to Duck Planet
          </h2>
          <div className="flex justify-center gap-3.5 items-center mb-4">
            <Icon
              icon={ImgDuck.src}
              className="flex-col font-medium"
              label="DuckChain"
              iconClass="w-16"
            />
            <span className="font-bold text-[2rem] pb-5">×</span>
            <Icon
              icon={ico.src}
              className="flex-col font-medium"
              label={label}
              iconClass="w-16 rounded-full"
            />
          </div>
          {isFinally === 0 && (
            <>
              <div className="flex justify-center items-center gap-1 mb-4">
                <Icon
                  icon={ImgEgg.src}
                  className=" font-bold text-[1.25rem]"
                  iconClass="w-[2rem]"
                  label="EGG"
                />
                <Icon
                  icon={ImgAnd.src}
                  className="font-bold ml-1 gap-2 text-[#FFDA00] text-[1.25rem]"
                  iconClass="w-3 pt-1"
                  label={egg}
                />
              </div>
              <p className="px-3 event_item font-medium mx-4 mb-6 py-2 rounded-lg text-center text-white/60 text-xs leading-[1.25rem]">
                {contont}
              </p>
            </>
          )}

          <Button
            className="mx-4 rounded-2xl text-lg text-[#0D0C00] h-12 "
            colors="secondary"
            onClick={() => goEarn()}
          >
            Start to Earn
          </Button>
        </div>
      </div>
    </Modal>
  );
}
export function PartnerModalSpin({
  onClick,
  isFinally,

  spin,
  ico,
  label,
  contont,
  title,
}: {
  onClick: () => void;
  isFinally: number | undefined;

  spin: number;
  ico: StaticImageData;
  label: string;
  contont: React.ReactNode;
  title: React.ReactNode;
}) {
  const [show, setShow] = useState<boolean>(true);
  const { trigger } = useCollectPaw();
  const goEarn = async () => {
    if (isFinally === 0) {
      const res = await trigger({});
      if (res) {
        showSucc("Collect successfully");
        setShow(false);
        onClick();
      } else {
        showError("Collect Failed");
      }
    }
  };
  return (
    <Modal open={show} onClose={() => setShow(false)} className="w-[17.25rem]">
      <div className="relative w-[17.25rem] font-[EXO2]">
        <Image
          src={ImgPartner_bg}
          alt=""
          className="w-[17.25rem] absolute -top-7 z-10 left-0"
        />
        <div className="w-full relative z-20 flex flex-col justify-center">
          <h2 className="text-center  text-[#FFDA00] font-bold  mb-3">
            {title}
          </h2>
          <div className="flex justify-center gap-3.5 items-center mb-4">
            <Icon
              icon={ImgDuck.src}
              className="flex-col font-medium"
              label="DuckChain"
              iconClass="w-16"
            />
            <span className="font-bold text-[2rem] pb-5">×</span>
            <Icon
              icon={ico.src}
              className="flex-col font-medium"
              label={label}
              iconClass="w-16 rounded-full"
            />
          </div>
          {isFinally === 0 && (
            <>
              <div className="flex justify-center items-center gap-1 mb-4">
                <Icon
                  icon={ImgSpin.src}
                  className=" font-bold text-[1.25rem]"
                  iconClass="w-[2rem]"
                  label="Spin"
                />
                <Icon
                  icon={ImgAnd.src}
                  className="font-bold ml-1 gap-2 text-[#FFDA00] text-[1.25rem]"
                  iconClass="w-3 pt-1"
                  label={spin}
                />
              </div>
              <p className="px-3 event_item font-medium mx-4 mb-6 py-2 rounded-lg text-center text-white/60 text-xs leading-[1.25rem]">
                {contont}
              </p>
            </>
          )}

          <Button
            className="mx-4 rounded-2xl text-lg text-[#0D0C00] h-12 "
            colors="secondary"
            onClick={() => goEarn()}
          >
            Spin Now!
          </Button>
        </div>
      </div>
    </Modal>
  );
}
