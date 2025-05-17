"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { PaymentType } from "./page";

import { useBalance } from "@/hooks/api/useEvent";
// import { useWallet } from "@/sections/wallet/hooks";

import { Dialog } from "@/components/Popover/Dialog";
import Button from "@/components/Button";
import { Icon } from "@/sections/Icon";
import { showSucc, showError } from "@/components/Popover/Message";

import ImgBlackStar from "./images/blackStar.svg";
import imgStartDuck from "./images/startDuck.svg";
import imgLoadingtDuck from "./images/loadingDuck.svg";
export default function DalogStar({
  show,
  setlectNum,
  payment,
  onClose,
}: {
  show: boolean;
  setlectNum: number;
  payment: PaymentType | null;
  onClose: () => void;
}) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // const { getBalance } = useBalance();
  // const { address } = useWallet();

  // const payStar = () => {
  //   if (!payment) return;

  //   Telegram.WebApp.openInvoice(payment.payLink, (status) => {
  //     if (status === "paid") {
  //       showSucc(`paid`);
  //       setIsLoading(true);
  //       if (address) {
  //         setTimeout(() => {
  //           getBalance(address);
  //         }, 3000);
  //       }
  //     } else if (status === "cancelled") {
  //       showError("cancelled");
  //       setIsLoading(false);
  //     } else if (status === "failed") {
  //       showError("failed");
  //       setIsLoading(false);
  //     }
  //   });
  // };
  useEffect(() => {
    if (!show) {
      setIsLoading(false);
    }
  }, [show]);
  return (
    <Dialog open={show} onClose={onClose}>
      <div className="relative font-[EXO2] text-center leading-tight pb-6 ">
        <div className="w-40 h-40 rounded-full bg-[#181818] absolute  left-1/2 -translate-x-1/2 -top-40">
          {isLoading ? (
            <Image src={imgLoadingtDuck} alt="" className="w-32 m-4" />
          ) : (
            <Image
              src={imgStartDuck}
              alt=""
              className="w-[5.5rem] ml-[1.625rem] mt-[2.375rem]"
            />
          )}
        </div>
        <h2 className="text-2xl font-bold mt-9">
          {isLoading ? "Depositing..." : "Deposit"}
        </h2>
        <p
          className={twMerge(
            "text-white/60 text-start",
            isLoading ? "my-6 mx-2" : "mt-6 mb-10"
          )}
        >
          {isLoading ? (
            "The stars have begun their journey. Duck Planet needs some time to confirm their safe arrival."
          ) : (
            <>
              Stars can only be sent one-way to Duck Planet.
              <span className="text-white font-bold">
                The deposit process is irreversible.
              </span>
            </>
          )}
        </p>
        {isLoading ? (
          <Button
            className="bg-[#FFDA00] w-full h-14 rounded-2xl text-black text-xl"
            onClick={onClose}
          >
            OK
          </Button>
        ) : (
          <Button
            className="bg-[#FFDA00] w-full h-14 rounded-2xl text-black text-xl"
            // onClick={() => payStar()}
          >
            <Icon
              icon={ImgBlackStar.src}
              iconClass="w-6"
              className="font-[EXO2] text-lg justify-center leading-none"
              label={
                <>
                  <span className="text-[1.75rem] mr-1">{setlectNum}</span>
                  Star
                </>
              }
            />
          </Button>
        )}
      </div>
    </Dialog>
  );
}
