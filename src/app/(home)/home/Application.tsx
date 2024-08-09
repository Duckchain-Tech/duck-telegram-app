"use client";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

import { useApplication } from "@/hooks/api/useHome";

import { openLink } from "@/utils/share";

import ImgApplicationBg from "./images/application_bg.png";

function ApplicationItem({
  isSoon,
  ico,
  href,
}: {
  isSoon: boolean;
  ico: string;
  href: string;
}) {
  const router = useRouter();
  return (
    <div
      className={twMerge(
        "relative cursor-pointer",
        isSoon && "pointer-events-none"
      )}
      onClick={() => {
        if (!href.includes("https:")) {
          router.push("/" + href);
        } else {
          openLink(href);
        }
      }}
    >
      <img src={ico} alt="" className="w-[6.75rem] h-[5.375rem]" />
      {isSoon && (
        <div className="absolute left-0 bg-black/70 top-0 flex justify-center items-center text-white/60 text-xs w-full h-full">
          Coming soon...
        </div>
      )}
    </div>
  );
}
export default function Application() {
  const { data } = useApplication();
  return (
    <div className="text-white px-4 mt-5 flex flex-col gap-2 relative">
      <Image
        src={ImgApplicationBg}
        alt=""
        className="absolute w-[11.375rem] -top-1 right-8 select-none"
      />
      <h2 className="text-lg font-bold leading-[2rem]">Application</h2>
      <div className="flex justify-start gap-2 items-center">
        {data && data?.length > 0
          ? data.map((item, index) => {
              return (
                <ApplicationItem
                  key={index}
                  ico={item.icon}
                  isSoon={item.isSoon === 1}
                  href={item.action}
                />
              );
            })
          : Array.from({ length: 3 }, (_, i) => {
              return (
                <div
                  key={i}
                  className="min-w-[6.75rem] h-[5.375rem] bg-white/10 animate-pulse rounded-xl"
                />
              );
            })}
      </div>
    </div>
  );
}
