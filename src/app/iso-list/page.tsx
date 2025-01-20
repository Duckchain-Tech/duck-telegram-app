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
