import Image from "next/image";

import ImgLock from "./images/lock.svg";
export default function LimitedTime() {
  return (
    <div className="border ml-1 flex gap-1 justify-center items-center overflow-hidden border-[#FF9429] pr-2 h-5 text-[#FF9429] rounded-[0.375rem] bg-white/60">
      <div className="bg-[#FF9429] h-full flex justify-center items-center px-1">
        <Image src={ImgLock} alt="" className="w-3" />
      </div>
      <span className="text-[0.625rem] font-bold">Limited Time</span>
    </div>
  );
}
