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

