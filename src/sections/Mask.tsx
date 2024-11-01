"use client";
import Image from "next/image";
import ImgMask from "@/app/assets/images/mask.png";
import { twMerge } from "tailwind-merge";

export function Mask({
  children,
  isHidden,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  isHidden?: boolean;
}) {
  return (
    <div
      className={twMerge(
        "min-h-screen z-10 relative  bg-gradient-to-b from-[#F7FFC8] to-[#FFCB41] from-[40%] ",
        className
      )}
    >
      <Image
        src={ImgMask}
        priority
        alt=""
        className="w-full min-h-screen pb-4"
      />
      {!isHidden && (
        <>
          <div
            className="absolute top-[11rem] left-1.5 w-[9.375rem] h-[9.375rem] rounded-full bg-[#F2F2F2] "
            style={{ filter: "blur(56px)" }}
          />

          <div
            className="absolute top-[11rem] right-4 w-[9.375rem] h-[9.375rem] rounded-full bg-[#6BD3E7] "
            style={{ filter: "blur(56px)" }}
          />
        </>
      )}

      <div>{children}</div>
    </div>
  );
}
