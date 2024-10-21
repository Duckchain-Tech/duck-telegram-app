"use client";
import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import Button from "@/components/Button";

import ImgStarNoticle from "./images/star_noticle.png";
import ImgBg from "@/app/assets/images/loading_bg.png";

function ExploreProgress({ step, number }: { step: number; number: number }) {
  return (
    <div className="fixed top-4 right-6 left-6 z-30">
      <div
        className={twMerge("grid grid-cols-3 gap-2 w-full")}
        style={{
          gridTemplateColumns: `repeat(${number}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: number }, (_, i) => (
          <div
            key={i}
            className={twMerge(
              "h-1 rounded-full",
              i === step ? "bg-white" : "bg-white/30"
            )}
          />
        ))}
      </div>
    </div>
  );
}

