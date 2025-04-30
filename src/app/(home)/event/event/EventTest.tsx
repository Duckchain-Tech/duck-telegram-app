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
export default function Eventtest() {
  const { totalNft } = useMintData();
  const { data: nfts, isLoading } = useOwnerNft();
  return (
    <div className="px-6 mt-6 leading-[1.375rem]">
      <h2 className="text-[1.125rem]  font-bold">Duck NFTs (Testnet)</h2>
      <div className="flex justify-between items-center mt-2 mb-4 text-sm text-white/60">
        <div className="flex justify-end items-center gap-1">
          NFT Collected:
          {nfts ? (
            <span className="text-base text-white font-bold">{totalNft}</span>
          ) : (
            <div className="w-6 h-4 bg-white/10 animate-pulse rounded" />
          )}
        </div>
        <div className="flex justify-end items-center gap-1">
          Unique NFT Types:
          <div className="text-base text-white font-bold flex items-center">
            {nfts ? (
              <>
                {nfts?.length ?? 0}
                <span className="text-white/60">/24</span>
              </>
            ) : (
              <div className="w-8 h-4 bg-white/10 animate-pulse rounded" />
            )}
          </div>
        </div>
      </div>
      <NftList nfts={nfts} isLoading={isLoading} />
    </div>
  );
}
