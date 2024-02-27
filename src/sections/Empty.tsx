import Image from "next/image";

import ImgEmpty from "./images/empty.png";
export default function Empty() {
  return (
    <div className="flex justify-center items-center flex-col mt-4 h-full  gap-1">
      <Image src={ImgEmpty} alt="" className="w-[12.5rem] " />
      <span className="text-white/50 text-xs ">No data</span>
    </div>
  );
}
