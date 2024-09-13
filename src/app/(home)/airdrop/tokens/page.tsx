"use client";
import { useState } from "react";
import Image from "next/image";

import { AirLinkList, AirLink, AirAssetsList } from "@/sections/AirdropTokens";

import {
  useLinkList,
  LinkListType,
  useAirdropDetail,
} from "@/hooks/api/useAirdrop";
import { openLink } from "@/utils/share";

// import ConnectWallet from "@/sections/wallet/index";

import ImgNav from "../images/stake_nav.png";

export default function Tokens() {
  const [show, setShow] = useState<boolean>(false);

  const isinclude = (data: LinkListType | undefined, name: string) => {
    if (!data || data.data.length <= 0) return [];
    return data.data.filter((item) => item.walletName === name);
  };
  const { data, mutate } = useLinkList();
  const { data: airAssetsList, mutate: updataAirAssetsList } =
    useAirdropDetail();
  return (
    <div className="flex-grow relative w-full px-6 pb-28 bg-[#0D0C00]">
      <>
        <AirLink data={data} onClick={() => setShow(true)} />
        <AirAssetsList data={airAssetsList} />
        {/* <Image
          src={ImgNav}
          alt=""
          className="mt-3 w-full cursor-pointer select-none"
          onClick={() => openLink("https://t.me/Bridge_StakeBot/Bridge_Stake")}
        /> */}
        {/* <ConnectWallet
          show={show}
          onClose={() => setShow(false)}
          walletInclude={[
            "okx",
            isinclude(data, "tomo").length ? "" : "tomo",
            isinclude(data, "duck").length ? "" : "duck",
          ].filter((item) => item != "")}
          mutate={() => {
            mutate();
            updataAirAssetsList();
          }}
          walletApiType="air"
          className=""
        /> */}
      </>
      <AirLinkList />
    </div>
  );
}
