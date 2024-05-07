"use client";
import { useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { usePathname, useRouter } from "next/navigation";

// import dayjs from "dayjs";

import { showWarn } from "@/components/Popover/Message";
import { useAirdrop } from "@/hooks/api/useAirdrop";

import Countdown from "@/components/Countdown/index";
import { AirTip } from "@/sections/AirdropTokens";
import Button from "@/components/Button";

import ImgDuck from "./images/duck.png";

import ImgTabIcon from "@/app/assets/images/tab_ico.svg";
import ImgOkxIcon from "@/app/assets/images/okx.svg";
import ImgOkxLogo from "./images/okx_logo.png";

import ImgPartner from "./images/partner.png";
import ImgAirtip_bg from "./images/airtip_bg.svg";

function AirdropPartner({ isNext }: { isNext?: boolean }) {
  return (
    <div className="flex justify-center items-center">
      {isNext ? (
        <Image
          src={ImgPartner}
          alt=""
          className="w-[14.25rem] mt-1 select-none"
        />
      ) : (
        <Image src={ImgOkxLogo} alt="" className="w-14 select-none" />
      )}
    </div>
  );
}
function AirdropTitle({ label }: { label: string }) {
  return (
    <h2 className="airdrop text-2xl leading-[1.625rem] font-[EXO2Itaic] font-extrabold">
      {label}
    </h2>
  );
}
function AirdropSimbel({ label }: { label: string }) {
  return <p className="text-white/60 font-bold text-sm">{label}</p>;
}
function AirTab({ isActive }: { isActive: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const tabList = [
    { titele: "Tokens", href: "/airdrop/tokens" },
    { titele: "Withdrawal", href: "/airdrop/withdrawal" },
  ];
  return (
    <div className="bg-[#0D0C00] rounded-t-[2rem] w-full px-6 flex justify-center items-center gap-[5.75rem]  relative z-20">
      {tabList.map((item) => {
        return (
          <div
            className={twMerge(
              "leading-[1.125rem] pt-3 w-fit relative flex flex-col items-center cursor-pointer",
              pathname === item.href
                ? "font-extrabold text-[#FFDA00] duration-300"
                : "font-semibold"
            )}
            key={item.titele}
            onClick={() => router.push(item.href)}
          >
            {item.titele}
            <div
              className={twMerge(
                "h-0.5 w-0 bg-[#FFDA00] mt-3.5  duration-300",
                pathname === item.href && "w-full"
              )}
            />
            {isActive === item.titele && (
              <Image
                src={ImgTabIcon}
                alt=""
                className="absolute top-1 -right-3 w-4 animate-event_scalc"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function AirMask({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState<boolean>(true);

  // const timestamp = dayjs("2025-01-16T10:00:00Z").utc().valueOf();
  return (
    <div className="absolute top-0 left-0 w-full flex flex-col">
      <div className="flex flex-col items-center gap-1 mb-3">
        <Image src={ImgDuck} alt="" className="w-[9.125rem] mt-3" />
        <AirTip
          show={show}
          onClick={() => setShow(false)}
          label={
            <div className="flex flex-col justify-start relative">
              <h3 className="text-sm font-bold text-start mb-0.5">
                Earn More Rewards with Partner Pools
              </h3>
              <p className="text-start font-normal mb-2 text-xs text-white/40">
                Stake $DUCK to earn multiple tokens,
                <br /> higher APRs available!
              </p>
              <Button
                colors="secondary"
                className="text-black rounded-lg mx-0 px-2 h-8 justify-center items-center flex w-fit texs-xs"
                onClick={() =>
                  window.open("https://dapp.hashpowerx.com/duck?from=miniapp")
                }
              >
                Explore Pools
              </Button>
              <Image
                src={ImgAirtip_bg}
                alt=""
                className="absolute -bottom-4 -right-4"
              />
            </div>
          }
        />
        <div className="flex flex-col gap-2 items-center">
          <AirdropTitle label="$DUCK Is Now Trading On:" />
          <AirdropPartner isNext={true} />
          {/* <Countdown timestamp={timestamp ?? 0} />
          <AirdropTitle label="Will Be Listed On" />
          <AirdropPartner />
          <AirdropSimbel label="16th January, 2025" /> */}
        </div>
      </div>
      <div className="flex-grow rounded-t-[2rem] bg-[#0D0C00]">
        <AirTab isActive="Tokens" />
        {children}
      </div>
    </div>
  );
}
