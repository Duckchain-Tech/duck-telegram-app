"use client";
import { useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { useEarnList, EarnListType } from "@/hooks/api/useEvent";

// import { useWallet, useDisconnect } from "@/sections/wallet/hooks";
import { formatAddress } from "@/utils/formatAddress";
import { useSearchRewordBind } from "@/hooks/api/useRewordBind";

import { useRewordAddress } from "@/hooks/api/useRewordBind";

import { Token } from "@/sections/Icon";
import Empty from "@/sections/Empty";
import Error from "@/sections/Error";
// import ConnectWallet from "@/sections/wallet/index";
import Button from "@/components/Button";

import ImgEarned_bg from "./images/earned_bg.png";
import ImgLoginOut from "./images/login_out.svg";
import ImgWallet from "@/sections/wallet/images/wallet.svg";

function EarnedItem(props: EarnListType) {
  const { balance, color, icon, id, name, projectName, unit } = props;
  return (
    <div className="flex justify-between rank_border items-center w-full  p-3 rounded-xl">
      <Token
        icon={icon}
        name={projectName}
        className="font-semibold text-sm"
        iconClass="w-6"
      />
      <div className="flex justify-end items-center gap-2">
        <span className="font-bold text-[#FFDA00] font-[EXO2Itaic]">
          {balance}
        </span>
        <span className="text-sm">{unit}</span>
      </div>
    </div>
  );
}
function EarnedSkeleton() {
  return (
    <div className="flex justify-between rank_border items-center w-full  p-3 rounded-xl">
      <div className="flex justify-between items-center gap-1">
        <div className="w-6 h-6 rounded-full bg-white/10 animate-pulse" />
        <div className="w-20 h-5 rounded-lg bg-white/10 animate-pulse" />
      </div>
      <div className="w-20 h-5 rounded-lg bg-white/10 animate-pulse" />
    </div>
  );
}
function EarntWallet({ onClick }: { onClick: () => void }) {
  // const { walletList } = useWallet();
  // const { getDisconnect } = useDisconnect();

  const { rewordBindAddress, rewordBindWallet, setRewordBindAddress } =
    useRewordAddress();

  return (
    <div className="flex justify-start items-center w-full mb-2.5">
      <p className="text-xs text-white/60">Your Reward Wallet:</p>
      <div className="flex justify-between flex-grow items-center gap-2 my-2 mx-2">
        <Button
          colors="secondary"
          className={twMerge(
            "flex-grow h-8 text-[#0D0C00] flex justify-center items-center rounded-lg px-0",
            rewordBindAddress && "bg-white/10 border border-white/10 text-white"
          )}
          disabled={!rewordBindAddress}
          onClick={() => {
            !rewordBindAddress && onClick();
          }}
        >
          {rewordBindAddress ? (
            <Token
              // icon={
              //   walletList[rewordBindAddress ? rewordBindWallet : "duck"].ico
              //     .src
              // }
              icon={ImgWallet.src}
              className="flex justify-center items-center text-xs gap-2.5"
              name={
                rewordBindAddress
                  ? formatAddress({
                      address: rewordBindAddress,
                      slices: [6, 6],
                    })
                  : "Select Wallet"
              }
              iconClass="w-4"
            />
          ) : (
            <span className="text-sm text-white/60">Link window closed.</span>
          )}
        </Button>
        {/* {rewordBindAddress && (
          <div
            className="w-10 h-8 cursor-pointer flex justify-center items-center rounded-lg bg-white/10 border border-white/10"
            onClick={() => {
              getDisconnect();
              setRewordBindAddress("");
            }}
          >
            <Image src={ImgLoginOut} alt="" className="w-4 select-none" />
          </div>
        )} */}
      </div>
    </div>
  );
}
export default function EarnedRewords() {
  const { data, isLoading } = useEarnList();
  const { data: searchRewordBind } = useSearchRewordBind();
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div className="min-h-screen font-[EXO2] relative flex flex-col  items-center bg-[#090909] py-5 px-6 text-white ">
      <Image
        src={ImgEarned_bg}
        alt=""
        className="absolute top-4 left-8 w-[20.5rem]"
      />
      <h2 className="font-bold text-2xl mb-6">Earned Rewards</h2>
      <p className="mb-2.5 text-xs text-white/60">
        The partner rewards will be distributed by partner and the time will be
        announced later. Stay tuned!
      </p>
      <EarntWallet onClick={() => setOpen(true)} />
      <div className="flex flex-col gap-3 w-full">
        {isLoading ? (
          <>
            <EarnedSkeleton />
            <EarnedSkeleton />
            <EarnedSkeleton />
            <EarnedSkeleton />
          </>
        ) : !data ? (
          <Error />
        ) : data?.length === 0 ? (
          <Empty />
        ) : (
          data?.map((item, index) => {
            return <EarnedItem {...item} key={index} />;
          })
        )}
      </div>
      {/* <ConnectWallet
        title="Select Reward Wallet"
        show={open}
        onClose={() => {
          setOpen(false);
        }}
        walletInclude={["okx", "tomo"]}
        isReword={true}
      /> */}
    </div>
  );
}
