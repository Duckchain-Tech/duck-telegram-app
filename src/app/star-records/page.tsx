"use client";

import { twMerge } from "tailwind-merge";
import { cva } from "cva";
import Image from "next/image";

import { useStarRecords } from "@/hooks/api/useStar";

import { Icon, Token } from "@/sections/Icon";
import { SimbelTimeLabel } from "@/sections/Item";
import Empty from "@/sections/Empty";
import Error from "@/sections/Error";

import { formatAddress } from "@/utils/formatAddress";
import { openLink } from "@/utils/share";

import ImgDuckLogo from "./images/duckLogo.svg";
import ImgStar from "@/app/(home)/star/images/star.svg";
import ImgtestStar from "@/app/(home)/star/images/testStar.svg";
import ImgTransit from "./images/transit.png";
import ImgArrived from "./images/arrived.svg";
import ImgTurn from "./images/turn.svg";

const baseStyle = cva({
  base: "text-xs  font-semibold w-[6.875rem] justify-end",
});
function StateItem({ type }: { type: number }) {
  if (type === 1)
    return (
      <Icon
        icon={ImgTransit.src}
        label="In transit..."
        iconClass="w-4 animate-spin"
        className={twMerge(baseStyle(), "text-[#F7931E]")}
      />
    );
  if (type === 2)
    return (
      <Icon
        icon={ImgArrived.src}
        label="Testnet Reached"
        iconClass="w-4 opacity-40"
        className={twMerge(baseStyle(), "text-[#52C41A99]/60 ")}
      />
    );
  if (type === 3)
    return (
      <Icon
        icon={ImgArrived.src}
        label="Mainnet Arrived"
        iconClass="w-4"
        className={twMerge(baseStyle(), "text-[#52C41A]")}
      />
    );
  return <></>;
}

function StartRecordItem({
  starNum,
  recordState,
  time,
  walletIcon,
  transportWallet,
  isDraw,
  hash,
}: {
  starNum: number;
  recordState: number;
  time: number;
  walletIcon: string;
  transportWallet: string;
  isDraw: number;
  hash: string;
}) {
  return (
    <div className="flex flex-col gap-2 py-3  border-b border-white/10">
      <div className="flex justify-between items-center">
        <div className="flex justify-start items-center gap-2">
          <span className="font-bold">To:</span>
          <Token
            icon={walletIcon}
            name={formatAddress({ address: transportWallet, slices: [6, 5] })}
            iconClass="w-4"
            className="flex-row-reverse items-end text-xs font-semibold text-white/60"
          />
          {hash && (
            <Image
              src={ImgTurn}
              alt=""
              className="w-4 cursor-pointer"
              onClick={() =>
                openLink(
                  "https://www.okx.com/web3/explorer/duckchain/tx/" + hash
                )
              }
            />
          )}
        </div>
        {isDraw === 2 && (
          <span className="px-2 py-0.5 spin_item rounded text-white/60 font-normal text-xs leading-[1.25rem]">
            Claimed to Mainnet
          </span>
        )}
      </div>

      <div className="flex justify-between items-center">
        <Icon
          icon={ImgtestStar.src}
          label={starNum}
          iconClass="w-4"
          className="font-bold text-sm gap-2 w-[5rem]"
        />
        <SimbelTimeLabel label={time} className="font-semibold font-[EXO2]" />
        <StateItem type={recordState} />
      </div>
    </div>
  );
}

function StartRecordSkeleton() {
  return (
    <div className="flex flex-col gap-2 py-3 items-center border-b border-white/10">
      <div className="flex w-full justify-start items-center gap-2">
        <span className="font-bold">To:</span>
        <div className="flex justify-start gap-2">
          <div className="w-[5rem] h-5 bg-white/10 animate-pulse rounded" />
          <div className="w-5 h-5 bg-white/10 animate-pulse rounded-full" />
        </div>
      </div>
      <div className="flex justify-between w-full items-center">
        <div className="w-[5rem] h-5 bg-white/10 animate-pulse rounded" />
        <div className="w-[5rem] h-5 bg-white/10 animate-pulse rounded" />
        <div className="w-[5rem] h-5 bg-white/10 animate-pulse rounded" />
      </div>
    </div>
  );
}

export default function StartRecords() {
  const { data: list, isLoading } = useStarRecords();
  return (
    <div className="min-h-screen bg-[#181818] text-white p-6 font-[EXO2]">
      <div className="flex flex-col items-start gap-1.5 mb-6">
        <Icon
          icon={ImgDuckLogo.src}
          label="Transport Record"
          iconClass="w-9"
          className="font-bold text-xl"
        />
        <p className="text-xs leading-[1.125rem] text-white/60">
          Stars deposited during the testnet{" "}
          <span className="text-[#FFDA00]">
            will be available on the mainnet within a few days.
          </span>
        </p>
      </div>
      <div className="flex justify-start items-center gap-3 mb-4">
        <h2 className="text-sm font-bold">Total Transported</h2>
        <Icon
          icon={ImgStar.src}
          label={
            !list ? (
              <div className="w-6 h-[0.875rem] bg-white/10 animate-pulse rounded"></div>
            ) : (
              list?.totalStar
            )
          }
          iconClass="w-4"
          className="font-bold text-sm text-[#FFDA00]"
        />
      </div>
      <div className="">
        {isLoading ? (
          <>
            <StartRecordSkeleton />
            <StartRecordSkeleton />
            <StartRecordSkeleton />
            <StartRecordSkeleton />
          </>
        ) : !list ? (
          <Error />
        ) : list?.records?.length === 0 ? (
          <Empty />
        ) : (
          list?.records?.map((item, index) => (
            <StartRecordItem
              hash={item?.hash ?? ""}
              key={index}
              isDraw={item?.isDraw ?? 0}
              starNum={item.amount}
              recordState={item.transportStatus}
              time={item.createAt}
              walletIcon={item.walletIcon}
              transportWallet={item.transportWallet}
            />
          ))
        )}
      </div>
    </div>
  );
}
