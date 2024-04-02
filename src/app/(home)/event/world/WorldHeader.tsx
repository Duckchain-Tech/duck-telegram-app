"use client";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

import { openLink } from "@/utils/share";
export default function WorldHeader() {
  const router = useRouter();
  return (
    <div className="absolute top-5 left-4">
      <div className="flex justify-start items-center gap-3">
        <div className="font-extrabold font-[EXO2Itaic] text-[2.25rem] leading-[2rem]">
          Duck World
        </div>
        {/* <Button
          onClick={() => router.push("/event/event")}
          className="text-sm mx-0 cursor-pointer font-bold leading-normal rounded-[0.625rem] px-[1.125rem] py-1 bg-[#FFDA00] text-black"
        >
          Earn Now
        </Button> */}
      </div>
      <p className="font-bold font-[EXO2Itaic] my-1 text-sm tracking-tight">
        Explore DuckChain Mainnet Ecosystem Incentives
      </p>
      <span
        className="text-xs border-b cursor-pointer"
        onClick={() =>
          openLink(
            "https://medium.com/@duckchain/duckchain-mainnet-event-guide-eggs-season-is-live-39252c1c7d55"
          )
        }
      >
        Learn More
      </span>
    </div>
  );
}
