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
