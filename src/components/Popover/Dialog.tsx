import { twMerge } from "tailwind-merge";

import Image from "next/image";

import ImgClose from "@/app/assets/images/close.svg";

interface DialogType {
  open?: boolean;
  isHiddenClose?: boolean;
  closeClassName?: string;
  className?: string;
  onClose?: () => void;
  children?: React.ReactNode;
}

export function Dialog(props: DialogType) {
  const { open, children, onClose, isHiddenClose, className, closeClassName } =
    props;

  return (
    <div
      className={twMerge(
        "invisible fixed left-0 top-0 z-40 h-screen w-screen opacity-0 transition-all",
        open && "visible opacity-100",
        className
      )}
    >
      <div className="fixed left-0 top-0 -z-10 h-screen w-screen bg-black/60" />

      <div
        className={twMerge(
          "absolute -bottom-full w-full  rounded-t-[2rem] bg-[#181818] px-6 pt-6 transition-all",
          open && "bottom-0"
        )}
      >
        <div
          className={twMerge(
            "flex relative justify-end z-20",
            isHiddenClose && "hidden",
            closeClassName
          )}
        >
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
