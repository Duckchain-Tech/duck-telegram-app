"use client";
import { use, useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

import { openLink } from "@/utils/share";
import { formatNumber, formatFixed } from "@/utils/formatNum";
import { formatAddress } from "@/utils/formatAddress";
import { useMintData } from "@/hooks/api/useEvent";
// import { useWallet, useDisconnect } from "@/sections/wallet/hooks";
import { showError, showSucc } from "@/components/Popover/Message";

import {
  useIsoPayStar,
  IsoItemtype,
  useIsoReword,
  useIso,
  useConsumed,
  useIsoStarProgress,
  useCollectIso,
} from "@/hooks/api/useIso";
import { useBalance } from "@/hooks/api/useEvent";
// import useTransfor from "@/hooks/useTransfor";
// import useAAOption from "@/hooks/useAAOption";

import { Icon } from "../Icon";
import Button from "@/components/Button";
// import ConnectWallet from "@/sections/wallet/index";
import { Dialog } from "@/components/Popover/Dialog";
import Popconfirm from "@/sections/Popconfirm";

import ImgProject from "./images/project_logo.png";
import ImgStar from "@/app/(home)/star/images/star.svg";
import ImgTestStar from "@/app/(home)/star/images/testStar.svg";
import ImgSuccess from "@/app/(home)/quests/task/images/success.svg";
import ImgLoginOut from "./images/login_out.svg";
import ImgWin from "./images/win.svg";
import ImgLoss from "./images/loss.svg";
import ImgStar1 from "@/app/(home)/star/images/star1.svg";
import ImgTip from "./images/tip.svg";
import ImgTipError from "./images/error_tip.svg";
import ImgTicket from "./images/ticket.svg";
import ImgExchange from "./images/exchange.svg";

function ISOSetionState({ state }: { state: number }) {
  const stateArr = [
    { type: "Closed", color: "#A5A5A5" },
    { type: "Up-Coming", color: "#FFDA00" },
    { type: "On-Going", color: "#52C41A" },
  ];
  return (
    <div
      className={twMerge(
        "font-[Poppins] cursor-pointer text-xs px-3 py-1 bg-[#2A3625] text-[#52C41A] rounded-full flex justify-center items-center gap-1",
        `text-[${stateArr[state - 1]?.color}]`
      )}
    >
      <div
        className="w-2 h-2 rounded-full"
        style={{ background: `${stateArr[state - 1]?.color}` }}
      />
      <span>{stateArr[state - 1]?.type}</span>
    </div>
  );
}

export function IsoDetailMask({
  children,
  icon,
  label,
}: {
  icon: StaticImageData;
  label: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="iso_detail_item p-3">
      <Icon
        icon={icon.src}
        label={label}
        className="font-bold text-base gap-2"
        iconClass="w-[1.125rem]"
      />

      {children}
    </div>
  );
}
export function ISOSetionHeader({
  className,
  isStar,
  isoItem,
}: {
  className?: string;
  isStar?: boolean;
  isoItem: IsoItemtype;
}) {
  const router = useRouter();
  return (
    <div className={twMerge("flex flex-col gap-2 font-[EXO2]", className)}>
      <div className="flex justify-between items-start">
        <div className="flex justify-start items-start gap-2.5">
          {isoItem?.logo ? (
            <>
              <img src={isoItem?.logo} className="w-14" alt="" />
              <div className="flex flex-col justify-between items-start gap-2">
                <h2 className="text-xl leading-tight font-bold max-w-[9rem]">
                  {isoItem.name}
                </h2>
                <div className="flex justify-start items-center gap-2">
                  {isoItem.social_media.map((item, index) => {
                    return (
                      <img
                        key={index}
                        src={item.icon}
                        alt=""
                        className="w-5 cursor-pointer select-none"
                        onClick={() => openLink(item.href)}
                      />
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-14 h-14 rounded-full bg-white/10 animate-pulse" />
              <div className="flex flex-col justify-between items-start gap-2">
                <div className="w-16 h-7 animate-pulse bg-white/10 rounded-lg" />
                <div className=" w-4 h-4 animate-pulse bg-white/10 rounded-full" />
              </div>
            </>
          )}
        </div>
        <div className="flex flex-col justify-start items-end gap-2">
          <ISOSetionState state={isoItem.state} />
          {isStar && (
            <Button
              disabled={!isoItem.iso_id}
              colors="secondary"
              className="h-7 rounded-lg flex justify-center items-center m-0 text-black p-0 w-16 text-sm font-[Poppins]"
              onClick={() => router.push(`/iso-detail?id=${isoItem.iso_id}`)}
            >
              Join
            </Button>
          )}
        </div>
      </div>
      {isoItem?.information ? (
        <p className="font-medium text-sm text-white/60">
          {isoItem.information}
        </p>
      ) : (
        <div className="w-full h-5 animate-pulse bg-white/10 rounded" />
      )}
    </div>
  );
}
export function IsoEchangeTicket({ isHidden = false }: { isHidden?: boolean }) {
  const { isTicket, setIsTicket } = useIso();
  return (
    <div
      className="flex justify-center items-center gap-1 px-3 py-1 bg-[#FFFFFF14] rounded-full cursor-pointer"
      onClick={() => setIsTicket(!isTicket)}
    >
      <Image src={ImgExchange} alt="" className="w-[0.875rem]" />
      {!isHidden && (
        <Image src={!isTicket ? ImgTicket : ImgStar} alt="" className="w-4" />
      )}
    </div>
  );
}
export function ISOSetionProgress({
  className,
  progress,
  total,
  price,
}: {
  className?: string;
  progress: number;
  total: number;
  price: number;
}) {
  const { isTicket } = useIso();
  return (
    <div className={twMerge("flex flex-col gap-2", className)}>
      <div className="flex justify-between items-center">
        <div className="flex justify-start gap-2 items-center ">
          <span>Progress</span>
          <IsoEchangeTicket />
        </div>
        <div className="flex justify-end items-center gap-1 font-semibold text-xs">
          <Icon
            icon={isTicket ? ImgTicket.src : ImgStar.src}
            label={
              <p className="font-semibold">
                {progress ? formatNumber(progress / (isTicket ? price : 1)) : 0}
                <span className="text-white/60 font-normal">
                  /{total ? formatNumber(total / (isTicket ? price : 1)) : 0}
                </span>
              </p>
            }
            iconClass="w-4"
            className="flex-row-reverse items-start"
          />
          {isTicket ? "Tickets" : "Star"}
        </div>
      </div>
      {total ? (
        <div
          className={twMerge(
            "h-2 w-full bg-[#FFFFFF14]  rounded-full  overflow-hidden"
          )}
        >
          <div
            className="bg-[#FFDA00] h-full rounded-full flex justify-center items-center"
            style={{ width: `${(progress / total) * 100}%` }}
          />
        </div>
      ) : (
        <div className="h-2 w-full bg-white/10 animate-pulse  rounded-full" />
      )}
    </div>
  );
}
export function IsoText({
  label,
  value,
  tip,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  tip?: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-center font-[EXO2] text-sm leading-tight">
      <div className="text-white/60 flex justify-start gap-0.5">
        {label}{" "}
        {tip && (
          <Popconfirm label={tip}>
            <Image
              src={ImgTip}
              alt=""
              className="w-4 cursor-pointer select-none"
            />
          </Popconfirm>
        )}
      </div>
      {value ? (
        <div>{value}</div>
      ) : (
        <div className="w-14 h-4 bg-white/10 animate-pulse rounded" />
      )}
    </div>
  );
}
export function IsoTestCard({
  label,
  value,
  className,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="h-14 bg-[#FFFFFF14] text-sm leading-[1rem] rounded-lg flex flex-col gap-2 items-center justify-center">
      <div
        className={twMerge(
          "text-white/60 underline decoration-dashed",
          className
        )}
      >
        {label}
      </div>
      {value ? (
        value
      ) : (
        <div className="w-12 h-4 bg-white/10 animate-pulse rounded" />
      )}
    </div>
  );
}
export function IsoTextList({
  isList,
  isoItem,
}: {
  isList?: boolean;
  isoItem: IsoItemtype;
}) {
  const { isLimit } = useIso();
  return (
    <div
      className={twMerge(
        "flex flex-col gap-2",
        !isList && "border-white/10 border-b pb-2"
      )}
    >
      <div className="grid grid-cols-3 gap-3  items-center mb-2">
        <IsoTestCard
          label="Reward Pool"
          value={
            isoItem?.reward_amount ? (
              <div className="flex justify-end items-center gap-1">
                <span>{formatNumber(isoItem?.reward_amount)}</span>
                <img src={isoItem?.logo} alt="" className="w-4 select-none" />
              </div>
            ) : (
              ""
            )
          }
        />
        <IsoTestCard
          label="Winners"
          value={isoItem.ticket_price ? formatNumber(isoItem?.winners) : ""}
        />
        <IsoTestCard
          label="Ticket Price"
          value={
            isoItem?.ticket_price ? (
              <Icon
                icon={ImgStar.src}
                label={isoItem?.ticket_price}
                className="flex-row-reverse"
                iconClass="w-3"
              />
            ) : (
              ""
            )
          }
        />
      </div>
      <IsoText
        label="Reward per Ticket:"
        value={
          isoItem?.ticket_price
            ? isoItem.reward_amount / isoItem.total_tickets +
              " " +
              isoItem?.symbol
            : ""
        }
      />
      {!isList && (
        <IsoText
          label="Total Tickets:"
          value={isLimit ? formatNumber(isoItem?.total_tickets) : "No Limit"}
          tip={"The total number of tickets allowed for this event."}
        />
      )}
      <IsoText
        label="Refund Policy:"
        value={isoItem?.refund_policy ?? ""}
        tip={
          <div>
            {/* Won: No Refund, Failed: Refund */}
            <p className="indent-2">Winning tickets are non-refundable.</p>
            <p className="indent-2">Losing tickets are refundable.</p>
            {/* All Refund:
            <li className="indent-2">All tickets are refunded.</li> */}
          </div>
        }
      />
    </div>
  );
}
export interface IsoTaskBaseType {
  icon_url?: string;
  content?: string;
  done?: boolean;
  disabled?: boolean;
  step: number;
  buttonClick: () => void;
}

export function IsoTask(props: IsoTaskBaseType) {
  const { content, done, icon_url, buttonClick, disabled, step } = props;
  return (
    <div
      className={twMerge(
        "flex justify-between items-center p-3 rounded-xl bg-[#D4D4D41F]"
      )}
    >
      <div className="flex justify-start items-center gap-2">
        <Image src={ImgProject} alt="" className="w-10 rounded-full" />
        <p className="font-medium text-sm">{content}</p>
      </div>
      {done ? (
        <Image src={ImgSuccess} alt="" className="w-10" />
      ) : (
        <Button
          size="small"
          colors={step === 2 ? "secondary" : "threeTh"}
          className="rounded-lg px-3.5  h-7 text-sm text-[#0D0C00] font-bold font-[Poppins]"
          disabled={disabled}
          onClick={buttonClick}
        >
          {step === 2 ? "Verify" : "Go"}
        </Button>
      )}
    </div>
  );
}
// function IsotWallet({ onClick }: { onClick: () => void }) {
//   const { address, wallet, walletList } = useWallet();
//   const { getDisconnect } = useDisconnect();
//   return (
//     <div className="flex justify-between items-center gap-2 ">
//       <Button
//         className="flex-grow h-12 text-[#0D0C00] flex justify-center items-center rounded-2xl px-0"
//         colors={address ? "threeTh" : "secondary"}
//         onClick={() => {
//           !address && onClick();
//         }}
//       >
//         <div className="flex justify-center items-center gap-2">
//           {address && (
//             <Image src={walletList[wallet].ico} alt="" className="w-7" />
//           )}
//           <span>
//             {address
//               ? formatAddress({ address: address, slices: [5, 11] })
//               : "Connect Wallet"}
//           </span>
//         </div>
//       </Button>
//       {address && (
//         <div
//           className="bg-[#FFFFFF29] flex justify-center items-center px-4 h-12 rounded-2xl cursor-pointer"
//           onClick={() => getDisconnect()}
//         >
//           <Image src={ImgLoginOut} alt="" className="w-6 select-none " />
//         </div>
//       )}
//     </div>
//   );
// }
function DepositeStar({
  show,
  onClose,
  selectStar,
}: {
  show: boolean;
  selectStar: number;
  onClose: () => void;
}) {
  const { trigger } = useIsoPayStar();
  // const { address, walletList, wallet } = useWallet();

  const { getBalance } = useBalance();

  // const payStar = async () => {
  //   const res: any = await trigger({
  //     walletType: walletList[wallet].walletType,
  //     walletAddress: address,
  //     amount: selectStar,
  //   });
  //   if (res) {
  //     Telegram.WebApp.openInvoice(res.payLink, (status) => {
  //       if (status === "paid") {
  //         showSucc(`paid`);
  //         onClose();
  //         if (address) {
  //           setTimeout(() => {
  //             getBalance(address);
  //           }, 3000);
  //         }
  //       } else if (status === "cancelled") {
  //         showError("cancelled");
  //       } else if (status === "failed") {
  //         showError("failed");
  //       }
  //     });
  //   }
  // };
  return (
    <Dialog
      open={show}
      onClose={onClose}
      className={"rounded-t-2xl"}
      isHiddenClose={true}
    >
      <h2 className="text-xl font-bold -mt-1 text-center mb-6">
        Insufficient DuckChain Stars
      </h2>
      <p className="text-sm leading-[1.25rem] text-white/60 text-center">
        You don't have enough DuckChain Stars. Please deposit Telegram Stars to
        convert them into DuckChain Stars or donate a smaller amount.
      </p>
      <Button
        colors="secondary"
        className="w-full text-[#0D0C00] rounded-2xl mt-8 mb-4"
        // onClick={() => payStar()}
      >
        <div className="flex justify-center items-center gap-1">
          Deposit{" "}
          <Icon
            icon={ImgStar1.src}
            label={selectStar}
            className=""
            iconClass="w-5"
          />{" "}
          Stars
        </div>
      </Button>
      <Button
        className="w-full bg-[#FFFFFF29] text-white rounded-2xl  mb-6"
        onClick={onClose}
      >
        Close
      </Button>
    </Dialog>
  );
}
function IsoStarlist({
  price,
  starList,
  state,
  endTime,
  id,
  total,
  updatalist,
}: {
  price: number;
  starList: number[];
  state: number;
  endTime: number;
  id: number;
  total: number;
  updatalist: () => void;
}) {
  const [show, setShow] = useState(false);
  const [curentStar, steCurrentStar] = useState<number>(0);
  const { starBalance } = useMintData();
  // const { address, wallet } = useWallet();
  const { starProgress, isLimit, setConsumer, isTicket } = useIso();
  const { trigger: getStarProgress } = useIsoStarProgress();
  const { trigger: getConsumed } = useConsumed();

  // const { sendtran, sendOkx } = useTransfor();
  // const { getOption } = useAAOption();

  // const transfor = async (num: number) => {
  //   await updatalist();
  //   if (state === 1) return showError("Expired");
  //   if (isLimit && starProgress >= total) return showError("Sold Out");
  //   if (wallet === "duck") {
  //     // await getOption("star", num);
  //   } else if (wallet === "tomo") {
  //     // await sendtran(num);
  //   } else if (wallet === "okx") {
  //     // await sendOkx(num);
  //   }
  //   setTimeout(async () => {
  //     await getStarProgress({ isoId: id });
  //     if (!address) return;
  //     await updatalist();
  //     const res = await getConsumed({ isoId: id, walletAddress: address });
  //     if (res) {
  //       setConsumer(res.data);
  //     }
  //   }, 10000);
  // };

  // const selectPay = async (selectNum: number) => {
  //   if (selectNum === -1) {
  //     if (Math.floor(starBalance / price) > 0) {
  //       if ((Math.floor(starBalance / price) * price) % 10 === 0) {
  //         await transfor((Math.floor(starBalance / price) - 1) * price);
  //       } else {
  //         await transfor(Math.floor(starBalance / price) * price);
  //       }
  //     } else {
  //       steCurrentStar(price);
  //       setShow(true);
  //     }
  //   } else {
  //     steCurrentStar(selectNum);
  //     if (selectNum > starBalance) {
  //       setShow(true);
  //     } else {
  //       await transfor(selectNum);
  //     }
  //   }
  // };
  // useEffect(() => {
  //   if (address) {
  //     getConsumed({ isoId: id, walletAddress: address });
  //   }
  // }, [address]);
  return (
    <div className="flex justify-center items-center gap-2">
      {starList && price
        ? starList?.map((item, index) => (
            <Button
              className="w-[4.625rem] h-9 flex rounded-lg justify-center items-center text-black  text-sm font-[EXO2] p-0"
              colors="threeTh"
              key={index}
              // disabled={!address || state !== 3}
              // onClick={() => selectPay(item)}
            >
              {index === 3 ? (
                <span>Max</span>
              ) : (
                <div className="flex justify-center items-center gap-1">
                  <Image
                    src={isTicket ? ImgTicket : ImgTestStar}
                    alt=""
                    className="h-4 w-auto"
                  />
                  <span>
                    {isTicket ? formatNumber(item / price) : formatNumber(item)}
                  </span>
                </div>
              )}
            </Button>
          ))
        : Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="w-[4.625rem] h-9 bg-white/10 animate-pulse rounded-lg"
            />
          ))}

      <DepositeStar
        selectStar={curentStar - Math.floor(starBalance)}
        show={show}
        onClose={() => setShow(false)}
      />
    </div>
  );
}
export function IsoStarBox({
  state,
  id,
  price,
  starList,
  endTime,
  total,
  onClick,
  updatalist,
}: {
  state: number;
  id: number;
  price: number;
  starList: number[];
  endTime: number;
  total: number;
  onClick: () => void;
  updatalist: () => void;
}) {
  const { starBalance } = useMintData();
  // const { address } = useWallet();
  const { consumer, isTicket } = useIso();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="flex justify-start gap-1 items-center font-[EXO2] text-sm font-bold">
          <span>{isTicket ? "You can buy" : "Balance"}</span>
          <Icon
            icon={isTicket ? ImgTicket.src : ImgTestStar.src}
            label={
              isTicket
                ? formatFixed(
                    Math.floor(starBalance / price) > 0
                      ? Math.floor(starBalance / price)
                      : 0
                  )
                : formatFixed(starBalance)
            }
            className={twMerge(
              "bg-white/20 rounded-full px-2 py-0.5 ",
              isTicket ? "text-[#FF7800]" : "text-[#FFDA00]"
            )}
            iconClass="w-[0.875rem]"
          />
        </div>
        <div className="flex justify-start gap-1 items-center font-[EXO2] text-sm font-bold">
          <IsoEchangeTicket />
          <span>{isTicket ? "Bought:" : "Committed:"}</span>
          <Icon
            icon={isTicket ? ImgTicket.src : ImgTestStar.src}
            label={
              // address
              // ? isTicket
              //   ? formatFixed(
              //       Math.floor(consumer / price) > 0
              //         ? Math.floor(consumer / price)
              //         : 0
              //     )
              //   : formatFixed(consumer)
              // :
              "0"
            }
            className={twMerge(isTicket ? "text-[#FF7800]" : "text-[#FFDA00]")}
            iconClass="w-[0.875rem]"
          />
        </div>
      </div>
      <IsoStarlist
        id={id}
        price={price}
        starList={starList}
        state={state}
        endTime={endTime}
        total={total}
        updatalist={updatalist}
      />
      {state === 2 ? (
        <div className="h-12 bg-[#FFFFFF14] rounded-2xl text-white/40 flex justify-center items-center">
          Coming Soon
        </div>
      ) : (
        <div className="h-12 bg-[#FFFFFF14] rounded-2xl text-white/40 flex justify-center items-center">
          Coming Soon
        </div>
        // <IsotWallet onClick={onClick} />
      )}
    </div>
  );
}
export function IsoReword({
  isoId,
  onClick,
}: {
  isoId: number;
  onClick: () => void;
}) {
  // const { address, wallet, walletList } = useWallet();
  const { reword, isTicket } = useIso();

  // const { getDisconnect } = useDisconnect();
  const { trigger: claim } = useIsoReword();
  const { trigger: collect } = useCollectIso();
  const isCollected = reword.refund_status == 1 || reword.is_claim == 1;

  // const collectReword = async () => {
  //   const res = await collect({
  //     isoId: isoId,
  //     walletAddress: address,
  //     walletType: walletList[wallet].walletType,
  //   });
  //   if (res) {
  //     showSucc("Refund successfully");
  //     const res = await claim({ walletAddress: address, isoId: isoId });
  //   }
  // };

  // useEffect(() => {
  //   if (isoId && address) {
  //     claim({
  //       walletAddress: address,
  //       isoId: isoId,
  //     });
  //   }
  // }, [address, isoId]);
  return (
    <div className="flex flex-col gap-4 w-full">
      {/* {address && reword.reward.symbol ? (
        <Icon
          icon={reword.reward.total ? ImgWin.src : ImgLoss.src}
          label={reword.reward.total ? "You Won!" : "Better Luck Next Time!"}
          className="text-[#FFDA00] font-bold text-lg gap-2 justify-center"
          iconClass="w-5"
        />
      ) : ( */}
      <div className="h-[1.625rem] w-32 mx-auto bg-white/10 animate-pulse rounded-lg" />
      {/* )} */}

      <div className="flex flex-col gap-2">
        <IsoText
          label="You Earned:"
          value={
            // address ? (
            //   <span className="font-bold">
            //     {formatNumber(reword.reward.total) + " " + reword.reward.symbol}
            //   </span>
            // ) : (
            //   ""
            // )
            ""
          }
        />
        <IsoText
          label="Refundable DuckChain Star:"
          value={
            // address ? (
            //   <Icon
            //     icon={isTicket ? ImgTicket.src : ImgTestStar.src}
            //     label={formatNumber(reword.refund.total)}
            //     className="font-bold"
            //     iconClass="w-4"
            //   />
            // ) : (
            //   ""
            // )
            ""
          }
        />
        <IsoText
          label="Address:"
          value={
            // address ? (
            //   <div className="flex justify-end items-center gap-2">
            //     {formatAddress({ address: address, slices: [4, 6] })}
            //     <Image
            //       src={ImgLoginOut}
            //       alt=""
            //       className="w-4 select-none "
            //       onClick={() => getDisconnect()}
            //     />
            //   </div>
            // ) : (
            //   ""
            // )
            ""
          }
        />
      </div>
      <div className="">
        <Icon
          icon={ImgTipError.src}
          label="Wallet connection is temporarily unavailable."
          iconClass="w-[1.125rem]"
          className="text-xs mb-4"
        />
        <Button className="btn_shadow w-full flex justify-center items-center bg-[#FFFFFF14] text-white/40 h-14 z-20">
          Wallet connection unavailable
        </Button>
      </div>
      {/* <Button
        className="w-full h-12 rounded-2xl text-black"
        colors="secondary"
        disabled={
          (address && isCollected) ||
          (address ? !reword.refund.total && !reword.reward.total : false)
        }
        onClick={!address ? onClick : () => collectReword()}
      >
        {!address ? "Connect Wallet" : "Refund"}
      </Button> */}
    </div>
  );
}
export function IsoFloatBox({
  state,
  price,
  id,
  starList,
  endTime,
  total,
  updatalist,
}: {
  state: number;
  price: number;
  id: number;
  starList: number[];
  endTime: number;
  total: number;
  updatalist: () => void;
}) {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div className="fixed bottom-0 left-0 w-full p-6 bg-[#181818] border border-[#FFFFFF14] rounded-t-3xl z-20">
      {state === 1 ? (
        <IsoReword isoId={id} onClick={() => setOpen(true)} />
      ) : (
        <IsoStarBox
          state={state}
          onClick={() => setOpen(true)}
          price={price}
          id={id}
          starList={starList}
          endTime={endTime}
          total={total}
          updatalist={updatalist}
        />
      )}
      {/* <ConnectWallet
        show={open}
        onClose={() => setOpen(false)}
        walletInclude={["duck", "tomo", "okx"]}
      /> */}
    </div>
  );
}
