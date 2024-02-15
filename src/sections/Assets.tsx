import { Icon } from "./Icon";

import { formatNumberStr } from "@/utils/formatNum";

import { useQuackData } from "@/hooks/api/useInfo";

import ImgEgg from "@/app/assets/images/egg.svg";
import ImgDuck from "@/app/assets/images/duck_token.svg";
export default function Assets() {
  const { decibel, eggs } = useQuackData();
  return (
    <div className="fixed z-20 top-[4.125rem] right-0 flex flex-col gap-2">
      <Icon
        label={formatNumberStr(eggs ?? 0)}
        icon={ImgEgg.src}
        className="text-[0.625rem] bg-[#FF7800] gap-0.5 font-bold rounded-l-2xl pl-1.5 pr-3  py-0.5 leading-[1rem]"
        iconClass="w-4 h-4 select-none"
      />
      <Icon
        label={formatNumberStr(decibel ?? 0)}
        icon={ImgDuck.src}
        className="font-bold text-[0.625rem] bg-[#FFDA00] rounded-l-2xl pl-1.5 pr-3  py-0.5 leading-[0.5rem]"
        iconClass="w-4 h-4 select-none"
      />
    </div>
  );
}
