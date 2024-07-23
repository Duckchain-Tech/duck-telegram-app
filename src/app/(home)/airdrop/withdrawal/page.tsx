"use client";
import { twMerge } from "tailwind-merge";

import { isAddress } from "web3-validator";
import {
  WithdrawalList,
  WithdrawalDialog,
  EditTip,
} from "@/sections/AirdropWithdrawal";
import { useAirdrop, useAirdropDetail } from "@/hooks/api/useAirdrop";
import { useRewordAddress } from "@/hooks/api/useRewordBind";
import Button from "@/components/Button";

export default function Withdrawal() {
  const {
    showWithdrawal,
    setShowWithdrawal,
    setIsEdit,
    withdrawalNum,
    errorList,
    setErrorList,
  } = useAirdrop();
  const { setClaimBindAddress, claimBindAddress } = useRewordAddress();

  const { data, mutate } = useAirdropDetail();

  const checkAddress = (address: string) => {
    if (!address) return setErrorList({ ...errorList, addressError: "" });
    if (isAddress(address)) {
      setErrorList({ ...errorList, addressError: "" });
    } else {
      return setErrorList({ ...errorList, addressError: "Invalid Address" });
    }
  };
  return (
    <div className="flex-grow relative w-full px-6 pb-40 bg-[#0D0C00]">
      <WithdrawalList />
      {/* <div className="w-full flex flex-col gap-1 mt-2.5">
        <p className="text-xs text-[#EC5A5A] text-end h-[0.875rem]">
          {errorList["addressError"]}
        </p>
        <input
          className={twMerge(
            "outline-none placeholder:text-white/40 w-full placeholder:font-normal rounded-xl mb-2.5 font-bold px-4 py-2.5 text-sm bg-[#2A2A2A] focus:border focus:border-[#FFDA00]",
            errorList["addressError"] && "border border-[#EC5A5A]",
            !errorList["addressError"] &&
              claimBindAddress &&
              "border border-[#52C41A]"
          )}
          placeholder="Please enter DuckChain address"
          value={claimBindAddress}
          onBlurCapture={(e: any) => checkAddress(e.target.value)}
          onChange={(e: any) => {
            setErrorList({ ...errorList, addressError: "" });
            setClaimBindAddress(e.target.value);
          }}
        />
      </div> */}
      <div className="fixed bottom-[10rem] right-6 left-6">
        <EditTip
          label={
            <p className="text-wrap">
              The airdrop claim period has ended. Thank you for being part of
              DuckChain!
            </p>
          }
        />
      </div>
      <Button
        className="fixed bottom-[6.7rem] right-6 left-6 text-black"
        colors="secondary"
        disabled={
          true
          // !withdrawalNum || !claimBindAddress || errorList["addressError"] != ""
        }
        onClick={() => {
          setShowWithdrawal(true);
        }}
      >
        Claim Ended
      </Button>
      <WithdrawalDialog
        open={showWithdrawal}
        onMutate={() => mutate()}
        onClose={() => {
          setShowWithdrawal(false);
          setIsEdit(false);
        }}
      />
    </div>
  );
}
