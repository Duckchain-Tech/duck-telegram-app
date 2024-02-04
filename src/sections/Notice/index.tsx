"use client";
import Image from "next/image";

import Modal from "@/sections/Modal";

import { openLink } from "@/utils/share";

import ImgDuck from "./images/duck_notice.png";
import ImgTg from "./images/tg.svg";
import ImgX from "./images/x.svg";
import ImgYoutube from "./images/youtube.svg";

const mediaList = [
  {
    name: "Telegram",
    icon: ImgTg,
    href: "https://t.me/DuckChainAnn",
  },
  {
    name: "Twitter",
    icon: ImgX,
    href: "https://x.com/Duck_Chain",
  },
  {
    name: "Youtube",
    icon: ImgYoutube,
    href: "https://www.youtube.com/@DuckChain-io",
  },
];

export default function Notice() {
  return (
    <Modal open={true} onClose={() => {}}>
      <div className="w-[9.25rem] h-[9.25rem] rounded-full bg-[#181818] absolute -top-[3.5rem] left-1/2 -translate-x-1/2 flex items-center ">
        <Image src={ImgDuck} alt="" className="w-[6rem] ml-[2.25rem]" />
      </div>
      <div className="pt-[3.5rem] font-[EXO2] text-start w-full">
        <h2 className="font-bold text-2xl text-center">Notice</h2>
        <p className="text-sm  leading-[1.375rem] my-6">
          Dear Duck Planet Citizens:
        </p>
        <p className="text-xs leading-[1.375rem] font-[EXO2] font-normal mb-6">
          The Game Is Currently Under
          <br />
          Maintenance. Please Follow Our Social
          <br />
          Media For The Latest News And Updates.
        </p>
        <div className="flex justify-center items-center gap-7 pb-4 ">
          {mediaList.map((item) => {
            return (
              <Image
                key={item.href}
                src={item.icon}
                alt=""
                className="w-10 select-none cursor-pointer"
                onClick={() => openLink(item.href)}
              />
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
