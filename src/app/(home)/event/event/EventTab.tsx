import { twMerge } from "tailwind-merge";

import { openLink } from "@/utils/share";

export default function EventTab({
  isMain,
  onClick,
}: {
  isMain: boolean;
  onClick: (type: boolean) => void;
}) {
  return (
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full">
      <div className="flex flex-col gap-1.5">
        <h2 className="border-text font-bold text-center font-[EXO2Itaic] text-[2rem] leading-[2rem]">
          Eggs Season
        </h2>
        <div className="flex font-bold justify-center items-center relative">
          <span
            className={twMerge(
              "tab_shadow cursor-pointer px-4 py-1  text-[#0D0C00] rounded-l-[0.625rem]",
              isMain ? "bg-white" : "bg-[#FFDA00]"
            )}
            onClick={() => onClick(false)}
          >
            Testnet
          </span>
          <span
            className={twMerge(
              "tab_shadow cursor-pointer px-4 py-1 bg-white text-[#0D0C00] rounded-r-[0.625rem]",
              isMain ? "bg-[#FFDA00]" : "bg-white"
            )}
            onClick={() => onClick(true)}
          >
            🔥Mainnet
          </span>
          <span className="absolute top-1/2 -translate-y-1/2 cursor-pointer right-3.5 text-xs leading-tight border-b" onClick={()=>openLink("https://medium.com/@duckchain/duckchain-mainnet-event-guide-eggs-season-is-live-39252c1c7d55")}>
            Learn More
          </span>
        </div>
      </div>
    </div>
  );
}
