"use client";
import { useState } from "react";

import { twMerge } from "tailwind-merge";
interface Nfttype {
  ico: string;
  name: string;
  className: string;
  icoClass: string;
  textClass: string;
  amount?: number;
  numIconClass?: string;
}
export default function Nft(props: Nfttype) {
  const { ico, name, className, icoClass, textClass, amount, numIconClass } =
    props;
  const [show, setShow] = useState<boolean>(false);
  return (
    <div
      className={twMerge(
        "min-w-20 w-20 h-20 cursor-pointer select-none  border relative  overflow-hidden  border-white/20 rounded-xl flex justify-center items-center ",
        className
      )}
      onClick={() => setShow(!show)}
    >
      <img
        src={ico}
        alt=""
        className={twMerge("w-20 h-20", className)}
        style={{ filter: "blur(12px)" }}
      />
      <div className="absolute z-10 top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 flex justify-center items-center">
        {show ? (
          <div className="flex justify-center items-center gap-1 font-bold px-3">
            <div className="w-1 h-1 rounded-full bg-white" />
            <p
              className={twMerge("font-[EXO2] text-xs leading-none text-center", textClass)}
            >
              {name}
            </p>
            <div className="w-1 h-1 rounded-full bg-white" />
          </div>
        ) : (
          <img
            src={ico}
            alt=""
            className={twMerge(
              "w-16 h-16 border border-white rounded-xl",
              icoClass
            )}
          />
        )}
      </div>
      {amount && amount > 1 && (
        <div
          className={twMerge(
            "absolute p-0.5  rounded-lg bottom-1 z-20 right-1 text-[0.625rem] font-bold text-center min-w-[1.125rem] h-5 bg-white text-black",
            numIconClass
          )}
          style={{
            clipPath: `polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)`,
          }}
        >
          <div
            className="w-full rounded h-full bg-[#FFDA00]  flex justify-center items-center"
            style={{
              clipPath: `polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)`,
            }}
          >
            <span>{amount}</span>
          </div>
        </div>
      )}
    </div>
  );
}
