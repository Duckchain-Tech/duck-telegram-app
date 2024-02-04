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
