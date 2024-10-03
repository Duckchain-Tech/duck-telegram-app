import { Icon } from "@/sections/Icon";

import ImgOpen from "./images/open.svg";
import { twMerge } from "tailwind-merge";

export default function BoxItem({
  label,
  ico,

  value,
  className,
  onClick,
}: {
  label: string;
  ico: string;
  value: number | null;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      className={twMerge(
        "w-full h-11 rounded-xl bg-white flex px-3 justify-between items-center text-sm leading-tight text-[#4E4E4E]",
        className
      )}
    >
      <div className="flex justify-start items-center gap-1">
        <Icon
          icon={ico}
          className="cursor-pointer font-medium gap-3 w-[8.5rem]"
          label={label}
          iconClass="select-none w-7 h-7"
        />
        {value !== null ? (
          <span className="font-bold text-sm">{value}</span>
        ) : (
          <div className="w-10 h-5 bg-black/10 animate-pulse rounded"></div>
        )}
      </div>
      {onClick && (
        <Icon
          icon={ImgOpen.src}
          className="flex-row-reverse cursor-pointer font-medium text-black"
          label="Open"
          iconClass="select-none w-5 h-5"
          onClick={value && value > 0 ? onClick : () => {}}
        />
      )}
    </div>
  );
}
