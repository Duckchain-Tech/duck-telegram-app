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
