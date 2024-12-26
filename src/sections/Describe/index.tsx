"use client";
import Image from "next/image";

import { openLink } from "@/utils/share";

import Modal from "@/sections/Modal";
import Button from "@/components/Button";

import ImgStar from "./images/startip.svg";

export default function Describe({
  show,
  onClose,
}: {
  show: boolean;
  onClose: () => void;
}) {
  return (
    <Modal open={show} onClose={onClose} className="w-[20rem]">
      <div className="w-[9.25rem] h-[9.25rem] rounded-full bg-[#181818] absolute -top-[3.5rem] left-1/2 -translate-x-1/2 flex items-center justify-center ">
        <Image src={ImgStar} alt="" className="w-[4.625rem]" />
      </div>
      <div className="pt-8 z-20 font-[EXO2]  text-center px-2">
        <h2 className="font-bold text-2xl">Telegram Stars</h2>
        <p className="text-sm my-6 text-start text-white/60">
          Telegram Stars enable payments for digital goods in the Telegram
          ecosystem, and can he purchased via in-app purchases or bots like
          PremiumBot.
        </p>

        <p className="text-sm  mb-10 text-start text-white/60">
          Now, simply{" "}
          <span className="text-[#FFDA00]">
            deposit your Stars into DuckChain
          </span>{" "}
          to enjoy a seamless Web3 experience, participate in mainnet
          activities, and{" "}
          <span className="text-[#FFDA00]">
            win Eggs along with other exciting prizes!
          </span>
        </p>
        <Button
          className="bg-[#FFDA00] text-black w-full mb-4"
          onClick={() =>
            openLink(
              "https://duckchain.medium.com/telegram-star-top-up-guide-db828872edfe"
            )
          }
        >
          learn more
        </Button>
      </div>
    </Modal>
  );
}
