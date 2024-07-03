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

      content: (
        <>
          Collect{" "}
          <IconText
            label="more DUCK points"
            ico={ImgIco4.src}
            className="flex-row-reverse"
          />{" "}
          to increase your experience leveland rank up. Higher ranks mean a
          bigger airdrop <br />
          reward at
          <IconText label="TGE!" ico={""} className="flex-row-reverse" />
        </>
      ),
      ico: ImgExplore2,
      buttonText: "More DUCK points!",
    },
    {
      title: (
        <>
          <span className="text-[#FFDA00]">Invite friends</span> to earn EGG and
          DUCK points!
        </>
      ),

      content: (
        <>
          During the event, every friend you invite earns you
          <IconText label="DUCK" ico={""} className="flex-row-reverse" />
          <IconText
            label="points"
            ico={ImgIco4.src}
            className="flex-row-reverse"
          />{" "}
          and{" "}
          <IconText
            label="EGG bonuses"
            ico={ImgIco6.src}
            className="flex-row-reverse"
          />{" "}
          . EGG will be a
          <IconText label="crucial" ico={""} className="flex-row-reverse" />
          <IconText
            label="factor"
            ico={""}
            icoClass="w-0"
            className="flex-row-reverse"
          />
          in airdrop calculations-don't miss out!
        </>
      ),
      ico: ImgExplore3,
      buttonText: "More Eggs, more airdrops!",
    },
    {
      title: (
        <>
          <span className="text-[#FFDA00]">Eggs </span> Season
        </>
      ),
      content: (
        <>
          Deposit{" "}
          <IconText
            label="Star"
            ico={ImgIco7.src}
            icoClass="w-4"
            className="flex-row-reverse"
          />{" "}
          invite friends, and use Star to redeem chances for a lucky draw.
          Prizes in the pool include{" "}
          <IconText
            label="Eggs"
            ico={ImgIco6.src}
            icoClass="w-4"
            className="flex-row-reverse"
          />{" "}
          , partner-provided{" "}
          <IconText
            label="Points"
            ico={""}
            icoClass="w-0"
            className="flex-row-reverse"
          />
          ,
          <IconText
            label="Tokens"
            ico={""}
            icoClass="w-0"
            className="flex-row-reverse"
          />
          , and
          <IconText
            label="USDT"
            ico={""}
            icoClass="w-0"
            className="flex-row-reverse"
          />{" "}
          rewards!
        </>
      ),
      ico: ImgExplore4,
      buttonText: "I'm in!",
    },
  ];
  return (
    <div className="h-screen overflow-hidden relative bg-[#0D0C00] font-[EXO2] ">
      <ExploreProgress step={step} />
      {exploreI_list.map((item, index) => {
        return (
          <ExploreItem
            key={index}
            {...item}
            onClick={() => {
              index === 3 ? router.push("/home") : setStep(index + 1);
            }}
            isShow={index === step}
            isFirst={index === 3}
          />
        );
      })}
    </div>
  );
}
