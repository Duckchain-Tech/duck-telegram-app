"use client";
import Image from "next/image";

import AirMask from "./AirHeader";
import ImgAirdrop_bg from "./images/airdrop_bg.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0D0C00] text-white relative">
      <Image src={ImgAirdrop_bg} alt="" />
      <AirMask>{children}</AirMask>
    </div>
  );
}
