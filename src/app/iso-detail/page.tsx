"use client";
import { useEffect, useState, Suspense } from "react";

import { useSearchParams } from "next/navigation";

import {
  ISOSetionHeader,
  ISOSetionProgress,
  IsoTextList,
  IsoText,
  IsoDetailMask,
  IsoTask,
  // IsoFloatBox,
} from "@/sections/ISOSetion/index";

import {
  useIsoList,
  IsoItemtype,
  defautIso,
  useIso,
  useIsoStarProgress,
} from "@/hooks/api/useIso";

import { formatTimestampSimbel } from "@/utils/formatTime";

import ImgTask from "./images/tasks.svg";
import ImgDuring from "./images/during.svg";
import ImgProject from "./images/project.svg";

export const dynamic = "force-dynamic";

function Detail() {
  const [isoItem, setIsoItem] = useState<IsoItemtype>(defautIso);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { trigger: getStarProgress } = useIsoStarProgress();
  const { starProgress, setIsLimit } = useIso();

  const { data: list, mutate: updatalist } = useIsoList();

  useEffect(() => {
    if (list?.length && id) {
      getStarProgress({ isoId: id });
      list.filter((item, index) => {
        if (item.iso_id == Number(id)) {
          setIsLimit(list[index].is_total_tickets === 1);
          return setIsoItem(list[index]);
        }
      });
    }
  }, [list, id]);
  return (
    <div className="min-h-screen font-[EXO2] flex flex-col gap-4  bg-[#090909] text-white py-6 px-4 pb-[15rem]">
      <ISOSetionHeader isoItem={isoItem} />
      <div>
        <IsoTextList isoItem={isoItem} />
        <ISOSetionProgress
          progress={starProgress ?? 0}
          total={isoItem?.star_total}
          price={isoItem?.ticket_price ?? 0}
          className="mt-3"
        />
      </div>
      {isoItem.task.length > 0 && (
        <IsoDetailMask icon={ImgTask} label="Task to Earn">
          <div className="flex flex-col gap-4">
            <p className="text-xs text-white/60">
              Complete the task to unlock free participation!
            </p>
            <IsoTask
              content="Join  Channel"
              done={false}
              icon_url={""}
              step={1}
              buttonClick={() => {}}
            />
            <IsoTask
              content="Join  Mini App"
              step={2}
              done={false}
              icon_url={""}
              buttonClick={() => {}}
            />
          </div>
        </IsoDetailMask>
      )}

      <IsoDetailMask icon={ImgDuring} label="Duration">
        <div className="mt-4 flex flex-col gap-2">
          <IsoText
            label="Start Time"
            value={
              isoItem.start_time
                ? formatTimestampSimbel(isoItem.start_time) + " UTC"
                : ""
            }
          />
          <IsoText
            label="End Time"
            value={
              isoItem.end_time
                ? formatTimestampSimbel(isoItem.end_time) + " UTC"
                : ""
            }
          />
        </div>
      </IsoDetailMask>
      <IsoDetailMask icon={ImgProject} label="Project Information">
        {isoItem.content ? (
          <div
            className="text-sm text-white/60 mt-4 leading-[1rem]"
            dangerouslySetInnerHTML={{ __html: isoItem.content }}
          />
        ) : (
          <div className="mt-4 flex flex-col gap-2">
            <div className="w-full h-[0.875rem] bg-white/10 animate-pulse rounded-lg" />
            <div className="w-full h-[0.875rem] bg-white/10 animate-pulse rounded-lg" />
            <div className="w-full h-[0.875rem] bg-white/10 animate-pulse rounded-lg" />
          </div>
        )}
      </IsoDetailMask>
      {/* <IsoFloatBox
        endTime={isoItem.end_time}
        state={isoItem.state}
        price={isoItem.ticket_price}
        id={isoItem.iso_id}
        starList={isoItem.star_list}
        total={isoItem.star_total}
        updatalist={() => updatalist()}
      /> */}
    </div>
  );
}

export default function IsoDetail() {
  return (
    <Suspense>
      <Detail />
    </Suspense>
  );
}
