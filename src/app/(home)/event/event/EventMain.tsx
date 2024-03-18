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

  return (
    <div className={twMerge(EventItemStyle(), " mb-4")}>
      <div className="flex justify-between  items-center">
        <Token
          icon={ImgSpin.src}
          name="Spin to Earn"
          className="font-base leading-tight"
          iconClass="w-10"
        />
        <NormalLabel
          label="Spin Chance"
          className="leading-[0.75rem]"
          value={spinNum ?? 0}
        />
      </div>
      <NormalText
        label={
          <>
            Spins reward you with{" "}
            <span className="text-[#FFDA00]">
              Eggs, USDT, TON, and exclusive partner rewards
            </span>{" "}
            on DuckChain!
          </>
        }
        className="text-white/80 my-2 text-xs leading-tight font-[EXO2] tracking-wider"
      />
      <span
        className="text-xs leading-tight font-bold border-b cursor-pointer"
        onClick={() => router.push("/event/world")}
      >
        🎁 Reward list
      </span>
      <EventItem content="Choose Spin Count" className="mt-4 text-white/60">
        <div className="flex justify-between items-center gap-2 mt-3">
          {spinList.map((item, index) => {
            return (
              <Button
                key={index}
                className={twMerge(
                  buttonStyle(),
                  spinNum >= item &&
                    "bg-[#FFDA00] p-0 w-[5.375rem] text-[#0D0C00]"
                )}
                disabled={item > spinNum}
                onClick={() => {
                  setShow(true);
                  if (index === 2) {
                    setSelectSpinNum(spinNum);
                  } else {
                    setSelectSpinNum(item);
                  }
                }}
              >
                {index === 2 ? (
                  "Max"
                ) : (
                  <>
                    {item} <span className="text-xs">Time</span>
                  </>
                )}
              </Button>
            );
          })}
        </div>
      </EventItem>
      <SpinTotalDialog
        open={show}
        amount={selectSpinNum}
        onClose={() => setShow(false)}
      />
    </div>
  );
}
function EventExchange({ updataEvent }: { updataEvent: () => void }) {
  const { data: code } = useInviteCode();

  return (
    <div className={twMerge(EventItemStyle())}>
      <Token
        icon={ImgExchange.src}
        name="Earn More Spin and Rewards"
        className="font-base leading-tight mb-4"
        iconClass="w-10"
      />
      <EventItem
        ico={ImgEchange_svg}
        label="Exchange Spins"
        content={
          <>
            Exchange 10 <span className="text-[#FFDA00]">DuckChain Stars</span>{" "}
            for 1 spin.Enter the number of spins you want in the box below.
          </>
        }
        className="mb-2 "
        contentClass="text-white/60"
      >
        <ExchangeDetail updataEvent={updataEvent} />
      </EventItem>
      <EventItem
        ico={ImgInvite_svg}
        label="Invite Friends"
        content="Earn 1 free spin for every 100 Star your invited friends deposit."
        contentClass="text-white/60"
      >
        <div>
          <NormalLabel
            label="Friends’ Star deposit amount: "
            value={code?.friend_recharge_total ?? 0}
            className="mt-1.5 mb-1"
          />
          <div className="flex justify-between items-center">
            <NormalLabel
              label="Spins earned by inviting: "
              value={Math.floor(Number(code?.friend_recharge_total ?? 0) / 100)}
              className=""
            />
          </div>
          <div className="flex justify-between items-center mt-3 w-full gap-2">
            <Button
              className={twMerge(
                "w-[11.5rem] h-8 rounded-lg btn_shadow text-xs font-[EXO2]  bg-[#FFDA00] text-[#0D0C00] p-0",
                !code && "bg-[#999]"
              )}
              onClick={() => shareOnTelegram(code?.inviteCode)}
              disabled={!code}
            >
              🎁 Invite Friends
            </Button>
            <Clipboard text={botUrl(code?.inviteCode)}>
              <Button
                className={twMerge(
                  "w-[6.875rem]  h-8 rounded-lg btn_shadow text-xs font-[EXO2]  bg-white text-[#0D0C00] p-0",
                  !code && "bg-[#999]"
                )}
                disabled={!code}
              >
                <div className="flex justify-center items-center gap-1 text-xs">
                  <Image src={ImgCopy} alt="" className="w-[0.875rem]" /> Copy
                </div>
              </Button>
            </Clipboard>
          </div>
        </div>
      </EventItem>
    </div>
  );
}
function EventDeposite() {
  const router = useRouter();
  return (
    <div className={twMerge(EventItemStyle())}>
      <Token
        icon={ImgStar.src}
        name="Deposit Stars"
        className="font-base leading-tight"
        iconClass="w-10"
      />
      <div>
        <EventItem
          content={
            <>
              Your <span className="text-[#FFDA00]">first Star deposit</span>{" "}
              will grant you one free spin.
            </>
          }
          className="mt-3 text-white/60 flex gap-3 justify-between items-center"
        >
          <Button
            className="w-[5.5rem] h-8 bg-[#FFDA00] rounded-[0.375rem] flex justify-center items-center text-black"
            onClick={() => router.push("/star")}
          >
            Deposit
          </Button>
        </EventItem>
      </div>
    </div>
  );
}
function EventExplorer() {
  return (
    <div className="py-2.5 px-3 bordder border-white/10 bg-white/10 flex justify-between items-center rounded-lg">
      <Icon
        icon={ImgGo.src}
        label="View more mainnet info on"
        className="flex-row-reverse font-semibold text-xs leading-tight  select-none"
        iconClass="w-2.5 h-2.5"
      />
      <span
        className="text-[#FFDA00] border-b border-[#FFDA00] text-xs leading-tight cursor-pointer"
        onClick={() => openLink("https://www.okx.com/web3/explorer/duckchain")}
      >
        OKX Explorer
      </span>
    </div>
  );
}

export default function EventMain({
  updataEvent,
}: {
  updataEvent: () => void;
}) {
  return (
    <div className="px-6 mt-3">
      <EventDeposite />
      <EventSpin />
      <EventExchange updataEvent={updataEvent} />
      <EventExplorer />
    </div>
  );
}
