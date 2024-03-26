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
