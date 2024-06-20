"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

import { useAirList, useCollectAir, AirType } from "@/hooks/api/useEvent";

import { formatNumberStr } from "@/utils/formatNum";

import Modal from "@/sections/Modal";
import Button from "@/components/Button";
import Nft from "@/sections/Nft";
import { Icon } from "../Icon";

import { showSucc } from "@/components/Popover/Message";

import ImgAir from "./images/air.png";
import ImgBg from "./images/air_bg.png";
import imgDuckToken from "@/app/assets/images/duck_token.svg";
import ImgMul from "./images/mul.svg";

function QuackItem({ airData }: { airData: AirType }) {
  return (
    <>
      <p className="text-sm text-white/60 font-normal text-center">
        {airData?.description}
      </p>
      <Image src={ImgAir} alt="" className="" />
      <div className="flex justify-center items-center gap-2 mb-1 text-xl">
        <Icon
          icon={imgDuckToken.src}
          label={<span>DUCK</span>}
          iconClass="w-6"
          className="justify-center gap-2"
        />
        <Icon
          icon={ImgMul.src}
          label={<span>{formatNumberStr(airData?.pointsAmount)}</span>}
          iconClass="w-2.5"
          className="justify-center gap-2"
        />
      </div>
    </>
  );
}
function NftItem({ airData }: { airData: AirType }) {
  return (
    <>
      <p className="text-sm text-white/60 font-normal text-center mb-2">
        {airData?.nftName} Campaign Rewards
      </p>
      <Nft
        className="w-[12.5rem] h-[12.5rem]"
        ico={airData.nftUrl}
        name={airData.nftName}
        icoClass="w-[10.5rem] h-[10.5rem]"
        textClass="text-xl"
      />
      <p className="text-center   text-xl">{airData?.nftName}</p>
    </>
  );
}
export default function AirModal({
  airList,
}: {
  airList: AirType[] | undefined;
}) {
  const [show, setShow] = useState<boolean>(true);

  const { trigger: collect } = useCollectAir();

  const collectAllow = async (id: number) => {
    const res = await collect({ id });
    if (res) {
      setShow(false);
      showSucc("Collect successfully");
    }
  };

  if (!airList || airList?.length === 0) return <></>;
  return (
    <Modal open={show} onClose={() => setShow(false)}>
      <div className="px-2 flex flex-col gap-4 -mt-3 font-[EXO2] font-bold">
        <div className="relative  flex items-center justify-center -mt-5 h-8 z-10">
          <Image
            src={ImgBg}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[10.5rem]"
            alt=""
          />
          <h2 className="text-center font-bold font-[EXO2] pt-4">Airdrop</h2>
        </div>
        {airList[0]?.airdropType === 1 ? (
          <QuackItem airData={airList[0]} />
        ) : (
          <NftItem airData={airList[0]} />
        )}
        <Button
          className="bg-[#FFDA00] rounded-lg w-full h-11 text-black text-lg"
          onClick={() => {
            airList[0].onClick
              ? airList[0].onClick()
              : collectAllow(airList[0]?.Id);
          }}
        >
          Collect
        </Button>
      </div>
    </Modal>
  );
}
