"use client";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";
import Image, { StaticImageData } from "next/image";

import Button from "@/components/Button";
import { IconText } from "@/sections/Icon";

import ImgExplore1 from "./images/explore1.png";
import ImgExplore2 from "./images/explore2.png";
import ImgExplore3 from "./images/explore3.png";
import ImgExplore4 from "./images/explore4.png";

import ImgExport_bg from "./images/explore_bg.png";
import ImgExplore_mask from "./images/explore_mask.png";

import ImgIco1 from "./images/ico1.svg";
import ImgIco2 from "./images/ico2.svg";
import ImgIco3 from "./images/ico3.svg";
import ImgIco4 from "@/app/assets/images/duck_token.svg";
import ImgIco6 from "@/app/assets/images/egg.svg";
import ImgIco7 from "@/app/(home)/star/images/star.svg";

interface ExploreItemType {
  title: React.ReactNode;
  content: React.ReactNode;
  ico: StaticImageData;
  buttonText: string;
  isShow: boolean;
  isFirst: boolean;
  onClick: () => void;
}

function ExploreProgress({ step }: { step: number }) {
  return (
    <div className={twMerge("grid grid-cols-4 gap-2 px-4 pb-3 pt-1")}>
      {Array.from({ length: 4 }, (_, i) => (
        <div
          key={i}
          className={twMerge(
            "h-1 rounded-full",
            i === step ? "bg-white" : "bg-[#333333]"
          )}
        />
      ))}
    </div>
  );
}
function ExploreItem(props: ExploreItemType) {
  const { title, content, ico, buttonText, onClick, isShow, isFirst } = props;
  return (
    <div className={twMerge(" relative", !isShow && "hidden")}>
      <Image src={ImgExplore_mask} alt="" className="w-full h-screen" />
      <Image
        src={ImgExport_bg}
        alt=""
        className={twMerge("absolute -top-6 -left-3", !isFirst && "hidden")}
      />
      <div className="absolute left-0 w-full px-6 top-0 flex flex-col items-center">
        <p
          className={twMerge(
            "font-black w-full text-start text-white text-xl mb-5 ",
            isFirst && "text-[2rem] leading-[2.5rem]"
          )}
        >
          {title}
        </p>
        <div className="font-[EXO]  mb-4  font-medium text-xs leading-[1.375rem] text-white/60">
          {content}
        </div>
        <Image src={ico} alt="" className="w-[19.125rem]" />
        <Button
          className="fixed h-14 rounded-2xl bottom-4 right-4 left-4 font-bold text-xl text-[#0D0C00]"
          colors="secondary"
          onClick={onClick}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
}
export default function Explore() {
  const router = useRouter();
  const [step, setStep] = useState<number>(0);
  const exploreI_list = [
    {
      title: (
        <>
          <span className="text-[#FFDA00]">Explore DuckChain</span> to Unlock
          more Opportunities!
        </>
      ),

      content: (
        <>
          In the{" "}
          <IconText
            label="Exploration"
            ico={ImgIco1.src}
            className="flex-row-reverse"
          />{" "}
          section, find the latest ways to join <br /> airdrops.{" "}
          <IconText
            label="Application"
            ico={ImgIco2.src}
            className="flex-row-reverse"
          />{" "}
          and{" "}
          <IconText
            label="Ecosystem"
            ico={ImgIco3.src}
            className="flex-row-reverse"
          />{" "}
          showcase DuckChain's official services and ecosystem projects.
        </>
      ),
      ico: ImgExplore1,
      buttonText: "What's more?",
    },
    {
      title: (
        <>
          <span className="text-[#FFDA00]">Complete quests</span> to earn DUCK
          points!
        </>
      ),

