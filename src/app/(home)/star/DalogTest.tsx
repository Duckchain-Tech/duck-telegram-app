"use client";
import Image from "next/image";

// import { useWallet } from "@/sections/wallet/hooks";
import { useTestCollect } from "@/hooks/api/useTest";

import { Dialog } from "@/components/Popover/Dialog";
import { Icon } from "@/sections/Icon";
import Button from "@/components/Button";
import { showSucc, showError } from "@/components/Popover/Message";

import ImgDialogTest from "./images/dialog_test.png";
import ImgStar from "./images/star.svg";
import { openLink } from "@/utils/share";

export default function DialogTest({
  show,
  onClose,
  confirmNum,
}: {
  show: boolean;
  onClose: () => void;
  confirmNum: number;
}) {
  // const { address, wallet, walletList } = useWallet();

  const { trigger: collect } = useTestCollect();

  // const collectStar = async () => {
  //   const res = await collect({
  //     walletType: walletList[wallet].walletType,
  //     walletAddress: address,
  //   });
  //   if (res) {
  //     showSucc("Confirm successfully");
  //     onClose();
  //   } else {
  //     showError("Confirm failed");
  //   }
  // };
  return (
    <Dialog open={show} onClose={onClose}>
      <div className="w-full">
        <Image
          src={ImgDialogTest}
          alt=""
          className="w-full absolute -top-4 left-0"
        />
        <div className="-mt-6 flex font-[EXO2] flex-col items-center">
