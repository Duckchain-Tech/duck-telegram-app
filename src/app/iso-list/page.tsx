"use client";
import Image from "next/image";

import { useIsoList, IsoItemtype, defautIso } from "@/hooks/api/useIso";
import { useRouter } from "next/navigation";

import { openLink } from "@/utils/share";

import {
  ISOSetionHeader,
  ISOSetionProgress,
  IsoTextList,
} from "@/sections/ISOSetion/index";
import Empty from "@/sections/Empty";
import Error from "@/sections/Error";

import ImgIsoBg from "./images/iso_list_bg.png";
import Button from "@/components/Button";

function IsoItem({ isoItem }: { isoItem: IsoItemtype }) {
  const router = useRouter();
  return (
    <div className="p-2.5 iso_item flex flex-col gap-4">
      <ISOSetionHeader isoItem={isoItem} />
      <IsoTextList isList={true} isoItem={isoItem} />
      <ISOSetionProgress
        progress={isoItem?.star_progress ?? 0}
        total={isoItem?.star_total ?? 0}
        price={isoItem.ticket_price ?? 0}
      />
      <Button
        className="text-black w-full h-8 rounded-lg flex justify-center items-center text-sm btn_shadow"
        colors="secondary"
        disabled={!isoItem.iso_id}
        onClick={() => router.push(`/iso-detail?id=${isoItem.iso_id}`)}
      >
        {isoItem.state === 1
          ? " Check Results"
          : isoItem.state === 2
            ? "Coming Soon"
            : "Participate"}
      </Button>
    </div>
  );
}
export default function IsoList() {
  const { data: list, isLoading } = useIsoList();
  const router = useRouter();
  return (
    <div className="min-h-screen bg-[#191919]  text-white flex flex-col">
      <Image className="w-full" src={ImgIsoBg} alt="" priority />
      <span
        className="font-bold text-xs leading-tight underline absolute top-[7.5rem] left-4 cursor-pointer"
        onClick={() =>
          openLink(
            "https://medium.com/@duckchain/duckchain-iso-let-your-star-flow-8723ff858de4"
          )
        }
      >
        Learn More
      </span>
      <div className="flex-grow bg-[#191919] rounded-t-[2rem] -mt-[1.875rem] flex flex-col gap-4 py-6 px-4 relative">
        <span
          className="font-bold text-xs leading-tight underline absolute top-1 right-4 cursor-pointer text-[#FFDA00]"
          onClick={() => router.push("/iso-reward")}
        >
          History
        </span>
        {isLoading ? (
          <>
            <IsoItem isoItem={defautIso} />
            <IsoItem isoItem={defautIso} />
          </>
        ) : !list ? (
          <Error />
        ) : list?.length === 0 ? (
          <Empty />
        ) : (
          list?.map((item, index) => <IsoItem key={index} isoItem={item} />)
        )}
      </div>
    </div>
  );
}
