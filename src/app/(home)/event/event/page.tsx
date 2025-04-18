"use client";
import { useState } from "react";
import Image from "next/image";

import { useEventInfo } from "@/hooks/api/useEvent";

import EventTab from "./EventTab";
import EventHeader from "./EventHeader";
import Eventtest from "./EventTest";
import EventDuck from "./EventEarne";
import EventMain from "./EventMain";

import ImgBg from "../images/event_bg.png";

import ImgMainEnd from "./images/maim_end.png";

export default function Event() {
  const [isMain, setIsMain] = useState<boolean>(true);

  const { data: eventInfo, mutate: updataEvent } = useEventInfo();

  return (
    <div className="min-h-screen font-[EXO2] relative bg-[#090909] text-white ">
      <Image src={ImgBg} alt="" className="w-full cursor-pointer select-none" />
      <EventTab isMain={isMain} onClick={(type: boolean) => setIsMain(type)} />
      <div className="absolute top-[11rem] left-0 bg-[#090909] flex flex-col  min-h-screen w-full pb-[9.5rem] rounded-t-[2rem]">
        {!isMain ? (
          <Eventtest />
        ) : (
          <>
            <EventHeader eventInfo={eventInfo} />
            <EventDuck />
            <div className="relative">
              <div className="flex flex-col gap-1 items-center absolute top-4 left-7 right-7 text-center">
                <h2 className="notic font-extrabold font-[EXO2Itaic] text-2xl text-[#FFDA00]">
                  Eggs Season Has Ended!
                </h2>
                <p className="text-sm text-white/60">
                  Make sure to set your reward wallet to receive the rewards you
                  earned from the event.
                </p>
              </div>
              <Image src={ImgMainEnd} alt="" />
            </div>

            {/* <EventMain updataEvent={updataEvent} /> */}
          </>
        )}
      </div>
    </div>
  );
}
