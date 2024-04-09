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
          <h2 className="text-center  text-xl font-bold mb-6">
            Claim DuckChain Stars
          </h2>
          <Icon
            icon={ImgStar.src}
            label={confirmNum}
            iconClass="w-7"
            className="mb-6 text-[#FFDA00] font-bold text-[1.75rem] leading-[2rem]"
          />
          <div className="text-sm text-white/60 event_item px-4 py-3">
            <p className="mb-3">
              Are you sure you want to claim DuckChain Stars to{" "}
              <span className="text-white">the address</span>
              <br />
              <span className="break-all text-[#FFDA00]">
                {
                  // address
                  ""
                }
              </span>{" "}
              ?
            </p>
            <p>
              Please double-check{" "}
              <span className="text-white">the amount and wallet address</span>{" "}
              before confirming.
            </p>
          </div>
          <div className="text-sm text-white/60 text-start w-full mt-4 mb-6 pl-4">
            Amount incorrect?{" "}
            <span
              className="underline border-white/60 cursor-pointer"
              onClick={() => openLink("https://forms.gle/fdGgb315CEodxz1P8")}
            >
              Fill out this form.
            </span>
          </div>
          <Button
            className="w-full text-black rounded-2xl mb-6 h-12"
            colors="secondary"
            // onClick={() => collectStar()}
          >
            Confirm
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
