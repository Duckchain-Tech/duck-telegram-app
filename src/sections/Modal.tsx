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

