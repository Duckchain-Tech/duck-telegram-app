"use client";
import { useState } from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { isAddress } from "web3-validator";

import dayjs from "dayjs";

import Countdown from "@/components/Countdown/index";
import { IconText } from "@/sections/Icon";
import Button from "@/components/Button";

import { useQuackAiInfo, useBindUpdataAddress } from "@/hooks/api/useQuackAi";

import { formatNumber } from "@/utils/formatNum";

import ImgStart from "./images/start.png";
import ImgBind from "./images/bind.png";
import ImgEnd from "./images/end.png";
import ImgTip1 from "./images/tip1.svg";
import ImgTip2 from "./images/tip2.svg";
import ImgTip3 from "./images/tip3.svg";
import ImgStep from "./images/step_icon.png";
import ImgAIQ from "@/app/assets/images/aiq.png";
import ImgEdit from "./images/edit.svg";
import { showError, showSucc } from "@/components/Popover/Message";

export default function QuackAi() {
  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState("");
  const [aiqAddress, setaiqAddress] = useState("");

  const timestamp = dayjs("2025-08-27T12:00:00Z").utc().valueOf();

  const { data, mutate } = useQuackAiInfo();
  const { trigger } = useBindUpdataAddress();

  const checkAddress = (address: string) => {
    if (!address) return setError("");
    if (!isAddress(address)) {
      setError("Invalid Address");
    }
  };

  const submitAddress = async () => {
    if (data?.address && aiqAddress === data?.address) {
      showError("Duplicate address");
      return;
    }
    const res = await trigger({ address: aiqAddress });
    if (res) {
      console.log(res);
      mutate();
      setIsEdit(false);
      setaiqAddress("");
      showSucc("Address registered successfully");
    } else {
      showError("Address registered failed");
    }
  };
  return (
    <div className="min-h-screen font-[EXO2] relative flex flex-col  items-center bg-[#090909] text-white ">
      <div className="relative">
        <Image
          src={data?.isEnd ? ImgEnd : data?.address ? ImgBind : ImgStart}
          alt=""
          className="w-full"
        />
        <div className="absolute top-0 left-0 w-full h-full">
          <p className="pt-1 text-center border-text font-extrabold font-[EXO2Itaic] text-2xl mb-2">
            {data?.isEnd ? "Registration Closed" : "Register Time Left"}
          </p>
          {data?.isEnd ? (
            <>
              <p className="text-center mt-2 opacity-60 text-sm mb-1.5">
                You can no longer register or edit your
                <br />
                EVM address.
              </p>
              <p className="text-center text-[#FFDA00] text-sm mb-6">
                Deadline: Aug 27, 12:00 PM UTC
              </p>
            </>
          ) : (
            <>
              <Countdown timestamp={timestamp ?? 0} />
              <p className="text-center mt-2 opacity-60 text-sm mb-3">
                Deadline: Aug 27, 12:00 PM UTC
              </p>
            </>
          )}

          <div className="mx-6 backdrop-blur-[9px] px-6 mb-2 flex justify-between items-center py-2 bg-[#FFFFFF1F] border border-[#FFFFFF14] rounded-2xl">
            <p className="text-sm leading-[1.4]">Status:</p>
            <IconText
              ico={
                data?.address
                  ? ImgTip2.src
                  : data?.isEnd
                    ? ImgTip3.src
                    : ImgTip1.src
              }
              label={data?.address ? "Registered" : "Unregistered"}
              icoClass="w-4"
              className={twMerge(
                "text-sm leading-none font-bold",
                data?.address
                  ? "text-[#52C41A]"
                  : data?.isEnd
                    ? "text-[#EC5A5A]"
                    : "text-[#FF7800]"
              )}
            />
          </div>

          <p className="text-center opacity-60 text-xs">
            {!data?.isEnd &&
              "Unregistered addresses will not receive AIQ point sync."}
          </p>
        </div>
      </div>
      <div
        className={twMerge(
          "flex-grow p-4 bg-[#0D0C00] rounded-t-[2rem] w-full z-20",
          data?.isEnd ? "-mt-[152px]" : "-mt-[152px]"
        )}
      >
        <div className="p-6 mb-3 bg-[#191919] gap-4 flex justify-between border border-[#FFFFFF14] rounded-[2rem]">
          <Image src={ImgStep} alt="" className="w-10 h-[220px]" />
          <div className="flex flex-grow flex-col gap-4">
            <div>
              <p className="text-[#FFDA00] text-xs leading-[1.5] font-bold mb-1">
                STEP 1
              </p>
              <p className="text-sm font-bold leading-[1.5]">
                Before Aug 27, 12:00 PM{" "}
                <span className="font-normal opacity-60">
                  - register and edit your EVM address.
                </span>
              </p>
            </div>
            <div>
              <p className="text-[#FFDA00] text-xs leading-[1.5] font-bold mb-1">
                STEP 2
              </p>
              <p className="text-sm font-bold leading-[1.5]">
                After the deadline{" "}
                <span className="font-normal opacity-60">
                  - registered addresses are locked; unregistered users lose AIQ
                  points.
                </span>
              </p>
            </div>
            <div>
              <p className="text-[#FFDA00] text-xs leading-[1.5] font-bold mb-1">
                STEP 3
              </p>
              <p className="text-sm font-bold leading-[1.5]">
                By Aug 30, 12:00 PM{" "}
                <span className="font-normal opacity-60">
                  - check your synced points on Quack AI.
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="px-4 py-2.5 mb-3 bg-[#2A2A2A] rounded-xl flex justify-between items-center">
          <p className="text-sm leading-none text-white/60">Your AIQ Points</p>
          <IconText
            ico={ImgAIQ.src}
            label={formatNumber(
              data?.isEnd
                ? data.address
                  ? (data?.qai ?? 0)
                  : 0
                : (data?.qai ?? 0)
            )}
            icoClass="w-5"
            className="font-bold text-sm leading-none text-white"
          />
        </div>
        <p className="text-sm mb-2 flex justify-between items-end">
          <span>Registered Address</span>
          {isEdit && error && (
            <span className="text-[#EC5A5A] text-xs leading-none">{error}</span>
          )}
        </p>
        {data?.isEnd ? (
          data?.address ? (
            <div className="bg-[#3A3A3A33] text-sm mb-7 truncate leading-none px-4 py-2.5 rounded-xl text-[#FFFFFF66]">
              {data.address}
            </div>
          ) : (
            <div className="bg-[#3A3A3A33] text-center text-sm mb-7 leading-none px-4 py-2.5 rounded-xl text-[#FFFFFF66]">
              Register Closed
            </div>
          )
        ) : isEdit ? (
          <input
            className={twMerge(
              "outline-none placeholder:text-white/40 mb-7 w-full placeholder:font-normal rounded-xl font-bold px-4 py-2.5 text-sm bg-[#2A2A2A] focus:border focus:border-[#FFDA00]",
              error && "border border-[#EC5A5A]",
              !error && aiqAddress && "border border-[#52C41A]"
            )}
            placeholder="Please enter your EVM address"
            value={aiqAddress}
            onBlurCapture={(e: any) => checkAddress(e.target.value)}
            onChange={(e: any) => {
              setError("");
              setaiqAddress(e.target.value);
            }}
          />
        ) : data?.address ? (
          <div className="bg-[#3A3A3A33] text-sm mb-7 truncate leading-none px-4 py-2.5 rounded-xl text-[#FFFFFF66]">
            {data.address}
          </div>
        ) : (
          <div className="bg-[#3A3A3A33] text-sm mb-7 leading-none px-4 py-2.5 rounded-xl text-[#FFFFFF66]">
            Click <span className="text-[#FFDA00] font-bold">Register</span> to
            input your address
          </div>
        )}

        {data?.isEnd ? (
          <Button
            className="w-full bg-[#74660E] font-bold text-black"
            disabled={true}
          >
            Registration Closed
          </Button>
        ) : !isEdit ? (
          <Button
            className="w-full bg-[#FFDA00] font-bold text-black"
            onClick={() => setIsEdit(true)}
          >
            {data?.address ? (
              <IconText
                ico={ImgEdit.src}
                label="Edit Address"
                icoClass="w-6"
                className="text-[#0D0C00] font-bold"
              />
            ) : (
              "Register"
            )}
          </Button>
        ) : (
          <div className="flex justify-between items-center gap-2.5">
            <Button
              className="w-[7.75rem] bg-[#ffffff] rounded-2xl font-bold text-black"
              onClick={() => {
                setError("");
                setaiqAddress("");
                setIsEdit(false);
              }}
            >
              Cancel
            </Button>
            <Button
              className="flex-grow rounded-2xl font-bold text-black"
              colors="secondary"
              disabled={error !== "" || !aiqAddress}
              onClick={() => submitAddress()}
            >
              Save
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
