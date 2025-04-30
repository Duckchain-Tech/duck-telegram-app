"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { useInviteCode } from "@/hooks/api/useCode";
import { botUrl, shareOnTelegram } from "@/utils/share";

import { useInfo } from "@/hooks/api/useInfo";
import { useOpen } from "@/hooks/api/useBox";

import { Mask } from "@/sections/Mask";
import BoxItem from "./BoxItem";
import Clipboard from "@/components/Clipboard/index";
import { Dialog } from "@/components/Popover/Dialog";
import Button from "@/components/Button";
import DukcText from "./FriendText";
import { Icon } from "@/sections/Icon";

import Assets from "@/sections/Assets";

import ImgCopy from "@/app/assets/images/copy.svg";
import ImgFriends from "./images/friends.png";
import ImgDucks from "./images/ducks.png";
import ImgBoxs from "./images/boxs.png";
import ImgAccept from "./images/accept.png";
import ImgEgg from "@/app/assets/images/egg.svg";
import ImgPoint from "./images/open.svg";

import dynamic from "next/dynamic";

const BoxAnimation = dynamic(() => import("@/sections/SageBox"), {
  ssr: false,
});
function OpenBox({
  value,
  onClick,
  isLoading,
}: {
  value: number | null;
  onClick: () => void;
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col items-center -mt-11 h-[24rem] overflow-hidden ">
      <div className="-mt-[8.8rem]   w-[15rem] h-[18rem] flex justify-center mb-10">
        <BoxAnimation isLoading={isLoading} />
      </div>
      <p className="pt-4 pb-10 font-bold text-[1.25rem] text-white ">
        Open{" "}
        <span className="text-[1.75rem] leading-[2.625rem] text-[#FFDA00]">
          {value}
        </span>{" "}
        Quack Boxes
      </p>
      <Button
        onClick={onClick}
        className="w-full  mt-2 h-11 bg-white text-black"
      >
        Open
      </Button>
    </div>
  );
}
function Accept({
  value,
  onClick,
}: {
  value: number | null;
  onClick: () => void;
}) {
  return (
    <div className="flex flex-col items-center h-[24rem] -mt-11">
      <Image src={ImgAccept} alt="" className="w-[12.5rem] -mt-2  ml-2" />
      <p className="pt-4 pb-10 font-bold text-[1.25rem] text-white">
        +{" "}
        <span className="text-[1.75rem] leading-[2.625rem] text-[#FFDA00]">
          {value}
        </span>{" "}
        DUCK
      </p>
      <Button
        onClick={onClick}
        className="w-full mt-2 h-11 bg-white text-black"
      >
        Accept
      </Button>
    </div>
  );
}
function EggContext({ egg }: { egg: number | null }) {
  const router = useRouter();
  return (
    <div className="rounded-2xl p-3 bg-white mb-2">
      <Icon
        icon={ImgDucks.src}
        className="gap-2 font-[EXO2] font-bold"
        label={"Egg Season Bonus"}
        iconClass="w-7"
      />
      <p className="mt-2 text-xs leading-[1.125rem] text-black/60">
        During the event, each successful referral of a new
        <br /> user grants a random reward of 5 to 15 Eggs.
      </p>
      <div className="flex justify-between items-center mt-2">
        <div className="flex justify-start items-center gap-2 text-sm">
          <Icon
            icon={ImgEgg.src}
            className="gap-2  font-medium "
            label={"Eggs Obtained"}
            iconClass="w-5"
          />
          {egg === null ? (
            <div className="h-5 w-10 bg-black/10 animate-pulse rounded" />
          ) : (
            <span className="font-bold">{egg}</span>
          )}
        </div>
        <Icon
          icon={ImgPoint.src}
          className="font-medium flex-row-reverse cursor-pointer leading-[1.25rem]"
          label={<span className="border-b border-black">Log</span>}
          iconClass="w-5"
          onClick={() => router.push("/egg-records")}
        />
      </div>
    </div>
  );
}
export default function Friend() {
  const { data: code } = useInviteCode();
  const { data: info, mutate } = useInfo();

  const [showBox, setShowBox] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [quacks, setQuacks] = useState<number>(0);

  const { trigger: open } = useOpen();
  const openBox = async () => {
    const res: any = await open({ openType: "-1" });
    if (res) {
      setIsLoading(true);
      setQuacks(res ? res?.obtain : 0);
      setTimeout(() => {
        mutate();
        setIsLoading(false);
        setShowBox(true);
        setIsOpen(true);
      }, 2000);
    }
  };
  const closeBox = () => {
    setShowBox(false);
    setIsOpen(false);
    setQuacks(0);
  };

  return (
    <>
      <Mask>
        <div className="absolute  w-full top-0 min-h-screen px-4">
          <h2 className="text-center pt-[0.875rem] font-[EXO] font-black text-[1.75rem] leading-[2.25rem]">
            Invite to Earn
          </h2>
          <Image
            src={ImgFriends}
            alt=""
            className="w-[20.375rem] mx-auto -mt-5"
          />
          <DukcText />
          <EggContext egg={info ? info.eggs : null} />
          <BoxItem
            label="Ducks Invited"
            ico={ImgDucks.src}
            value={code ? code?.boxesEarned : null}
            className="mb-2"
          />
          <BoxItem
            label="Quack Box"
            ico={ImgBoxs.src}
            value={info ? info?.boxAmount : null}
            onClick={() => setShowBox(true)}
          />
          <Clipboard
            className="flex justify-between h-11 w-full gap-4 mt-6"
            text={botUrl(code?.inviteCode)}
          >
            <div
              className="leading-normal flex-grow text-center bg-black text-white cursor-pointer  rounded-full py-2.5 font-bold"
              onClick={() => shareOnTelegram(code?.inviteCode)}
            >
              Invite Friends
            </div>
            <div className="bg-black w-11 h-11 cursor-pointer rounded-full flex justify-center items-center">
              <Image
                src={ImgCopy}
                alt=""
                className="w-6  cursor-pointer select-none"
              />
            </div>
          </Clipboard>
        </div>
        <Assets />
      </Mask>
      <Dialog open={showBox} onClose={() => closeBox()}>
        {!isOpen ? (
          <OpenBox
            value={info ? info?.boxAmount : 0}
            isLoading={isLoading}
            onClick={() => openBox()}
          />
        ) : (
          <Accept
            value={quacks ? quacks : 0}
            onClick={() => {
              closeBox();
            }}
          />
        )}
      </Dialog>
    </>
  );
}
