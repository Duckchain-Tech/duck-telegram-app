import Image from "next/image";

import ImgError from "./images/error.png";
export default function Error() {
  return (
    <div className="flex justify-center items-center flex-col mt-4 h-full  gap-1">
      <Image src={ImgError} alt="" className="w-[12.5rem] " />
      <span className="text-white/50 text-xs ">Error</span>
    </div>
  );
}
