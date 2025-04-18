"use client";
import Image from "next/image";

import { Icon } from "@/sections/Icon";
import Nft from "@/sections/Nft";

import { useOwnerNft, NftType, useMintData } from "@/hooks/api/useEvent";

import ImgNoNft from "../images/noNft.svg";

function NftList({
  nfts,
  isLoading,
}: {
  nfts: NftType[] | undefined;
  isLoading: boolean;
}) {
  return (
    <div className="grid grid-cols-3 gap-3 ">
      {Array.from({ length: 24 }, (_, i) =>
        isLoading ? (
          <div
            className="w-[6.5rem] h-[6.5rem] bg-white/10 animate-pulse rounded-xl"
            key={i}
          />
        ) : nfts && nfts[i] ? (
          <Nft
            key={i}
            className="w-[6.5rem] h-[6.5rem]"
            ico={nfts[i]?.img_url}
            name={nfts[i]?.name}
            icoClass="w-[5.25rem] h-[5.25rem]"
            textClass="text-base"
            amount={nfts[i]?.amount}
            numIconClass="min-w-6 h-7 text-sm"
          />
        ) : (
          <Image src={ImgNoNft} alt="" key={i} className="w-[6.5rem]" />
        )
      )}
    </div>
  );
}
