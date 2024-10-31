import { twMerge } from "tailwind-merge";
import Image from "next/image";

import ImgClose from "@/app/assets/images/close.svg";
export default function Modal({
  open,
  onClose,
  children,
  className,
}: {
  open?: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        "invisible fixed left-0 top-0 z-40 h-screen w-screen opacity-0 transition-all",
        open && "visible opacity-100"
      )}
    >
      <div className="fixed left-0 top-0 -z-10 h-screen w-screen bg-black/60" />

      <div
        className={twMerge(
          "absolute top-1/2  -translate-y-1/2 left-1/2 -translate-x-1/2 w-[16.25rem]  rounded-2xl bg-[#181818]  p-4 transition-all text-white flex flex-col items-center",
          className
        )}
      >
        <div className="flex w-full justify-end cursor-pointer z-20">
          <Image
            src={ImgClose}
            alt=""
            className="w-6 cursor-pointer select-none"
            onClick={onClose}
          />
        </div>
        {children}
      </div>
    </div>
  );
}
