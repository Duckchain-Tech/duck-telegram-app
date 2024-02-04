"use client";
import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import { cva } from "cva";
import { useRouter } from "next/navigation";

import { openLink } from "@/utils/share";
import { botUrl, shareOnTelegram } from "@/utils/share";

import { useInviteCode } from "@/hooks/api/useCode";
import { useMintData } from "@/hooks/api/useEvent";
// import { useWallet } from "@/sections/wallet/hooks";
// import useTransfor from "@/hooks/useTransfor";
// import useAAOption from "@/hooks/useAAOption";

import { Icon, Token } from "@/sections/Icon";
import { NormalLabel, NormalText } from "@/sections/Item";
import Clipboard from "@/components/Clipboard/index";
import SpinTotalDialog from "./SpinDialog";

import ImgGo from "../images/point_to.svg";
import ImgCopy from "../images/copy.svg";
import ImgSpin from "../images/spin.png";
import ImgExchange from "../images/exchange.png";
import ImgDeposit_svg from "../images/deposit.svg";
import ImgEchange_svg from "../images/exchange.svg";
import ImgInvite_svg from "../images/invite.svg";
import ImgSpin_svg from "../images/spin.svg";
import Button from "@/components/Button";

import ImgStar from "../images/star.svg";
import ImgTestStar from "@/app/(home)/star/images/testStar.svg";
import Imgton from "../images/ton.svg";

const buttonStyle = cva({
  base: "w-[5.5rem] text-[1.125rem] h-8 rounded-[0.375rem] flex justify-center items-center",
});
const EventItemStyle = cva({
  base: "mb-3 p-3 event_bg rounded-2xl",
});

function EventItem({
  ico,
  label,
  className,
  content,
  contentClass,
  children,
}: {
  ico?: StaticImageData;
  label?: string;
  className?: string;
  content?: React.ReactNode;
  contentClass?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={twMerge("rounded-lg event_item py-2 px-3", className)}>
      {ico && (
        <Token
          icon={ico.src}
          name={label}
          className="font-semibold mb-1.5 h-6 leading-[1.5rem] text-base"
          iconClass="w-4"
        />
      )}
      <p className={twMerge("text-xs", contentClass)}>{content}</p>
      {children}
    </div>
  );
}
function ExchangeDetail({ updataEvent }: { updataEvent: () => void }) {
  const [changeNum, setChangeNum] = useState<number>(0);
  const spinList = [
    { label: "1", num: 1 },
    { label: "5", num: 5 },
    { label: "10", num: 10 },
    { label: "MAX", num: 100000 },
  ];
  const [gasType, setGastype] = useState<string>("ton");
  const { starBalance, tonBalance } = useMintData();

  // const { wallet, address } = useWallet();

  // const { sendtran, sendOkx } = useTransfor();
  // const { getOption } = useAAOption();
  // const sublit = async () => {
  //   if (wallet === "duck") {
  //     // await getOption(gasType, changeNum * 10);
  //   } else if (wallet === "tomo") {
  //     // await sendtran(changeNum * 10);
  //   } else if (wallet === "okx") {
  //     // await sendOkx(changeNum * 10);
  //   }
  //   setTimeout(async () => {
  //     await updataEvent();
  //   }, 10000);
  // };
  // useEffect(() => {
  //   if (wallet) {
  //     if (wallet !== "duck") {
  //       setGastype("ton");
  //     } else {
  //       setGastype("star");
  //     }
  //   }
  // }, [wallet]);
  return (
    <div className="relative">
      <div className="flex justify-start items-center gap-1.5 absolute -top-[4.7rem] right-0">
        <span className="text-[0.625rem] text-white/60">Gas:</span>
        <div className="flex justify-start items-center border-white/10 border rounded">
          {/* {wallet === "duck" ? (
            <Token
              icon={ImgTestStar.src}
              name="Star"
              className={twMerge(
                "text-xs py-1.5 px-2 gap-1 cursor-pointer",
                gasType === "star" && "bg-[#FFDA00] text-black rounded"
              )}
              iconClass="w-3"
            />
          ) : ( */}
          <Token
            icon={Imgton.src}
            name="Ton"
            className={twMerge(
              "text-xs py-1.5 px-2 gap-1 cursor-pointer",
              gasType === "ton" && "bg-[#FFDA00] text-black rounded"
            )}
            iconClass="w-3"
          />
          {/* )} */}
        </div>
      </div>
      <div className="border flex justify-between items-center  border-white/10 rounded-lg px-2 py-1.5 mt-3">
        <Token
          icon={ImgSpin_svg.src}
          name="Spin"
          iconClass="w-3"
          className="text-sm w-[3.4rem] gap-1 mr-1 border-r border-white/10"
        />
        <div className="flex w-full justify-between items-center gap-1">
          {spinList.map((item) => {
            return (
              <div
                key={item.label}
                className={twMerge(
                  "w-[2.75rem] h-7 flex justify-center items-center font-bold text-xs bg-[#535353] rounded cursor-pointer",
                  changeNum === item.num && "bg-[#FFDA00] text-black",
                  item.label === "MAX" &&
                    ![1, 5, 10].includes(changeNum) &&
                    changeNum &&
                    "bg-[#FFDA00] text-black"
                )}
                onClick={() => {
                  if (item.label == "MAX") {
                    setChangeNum(Math.floor(starBalance / 10));
                  } else {
                    setChangeNum(Number(item.num));
                  }
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-between items-center mt-2 w-full">
        <NormalLabel
          label="DuckChain Star Balance"
          value={`${starBalance}(-${changeNum * 10})`}
          className="flex-wrap"
        />
        <Button
          className="w-[6.75rem] m-0 text-xs rounded-lg h-8 text-[#0D0C00] flex justify-center items-center"
          colors="secondary"
          // onClick={() => sublit()}
          disabled={
            starBalance == 0 ||
            starBalance < changeNum * 10 ||
            // !address ||
            !changeNum ||
            (gasType === "ton" && !tonBalance)
          }
        >
          Exchange
        </Button>
      </div>
    </div>
  );
}
function EventSpin() {
  const spinList = [1, 10, 1];
  const router = useRouter();
  const { spinNum } = useMintData();
  const [selectSpinNum, setSelectSpinNum] = useState<number>(1);
  const [show, setShow] = useState<boolean>(false);

