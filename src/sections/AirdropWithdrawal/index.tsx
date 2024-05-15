"use client";
import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import { openLink } from "@/utils/share";

// import dayjs from "dayjs";
import TonWeb from "tonweb";

import {
  useAirdrop,
  useBindExchange,
  useUpdataExchange,
  useStakeAirdrop,
  useClaimAirdrop,
  useIsClaim,
} from "@/hooks/api/useAirdrop";
import { useRewordAddress } from "@/hooks/api/useRewordBind";
import { formatNumber } from "@/utils/formatNum";
import { showError, showSucc } from "@/components/Popover/Message";
import { formatAddress } from "@/utils/formatAddress";

import { Icon } from "@/sections/Icon";
import Button from "@/components/Button";
import { Dialog } from "@/components/Popover/Dialog";
// import { TonButton } from "@/sections/WalletButton";
// import ConnectWallet from "@/sections/wallet/index";
import Countdown from "@/components/Countdown/index";

import ImgDuckBlack from "./images/duck_black.svg";
import ImgDuck from "./images/duck.svg";
import ImgCex from "./images/cex_logo.png";
import ImgStake from "./images/boost_logo.png";
import ImgDuckChain from "./images/duck-chain.png";

import ImgStake1 from "./images/cex.png";
import ImgStake2 from "./images/stake.png";
import ImgSuccess from "./images/success_point.svg";
import ImfOffChain from "./images/off_chain.png";
import ImfOffAddress from "./images/off_address.png";
import ImgCexSuccess from "./images/cex_success.png";
import ImgEdit from "./images/edit.svg";
import ImgTip from "./images/tip.svg";

import ImgError from "./images/error.svg";

export function WithdrawalButton() {
  const [show, setShow] = useState<boolean>(false);

  const {
    withdrawalList,
    withdrawalType,
    withdrawalNum,
    setShowWithdrawal,
    setIsEdit,
  } = useAirdrop();

  const { data } = useIsClaim();

  return (
    <div>
      <div className="fixed bottom-[6.7rem] right-6 left-6">
        {withdrawalType === "stake" ? (
          <Button
            className={twMerge(
              "rounded-2xl text-black w-full h-12 flex justify-center gap-2.5",
              withdrawalNum && "flash-button"
            )}
            colors="secondary"
            disabled={!withdrawalNum}
            onClick={() => setShowWithdrawal(true)}
          >
            Boost
          </Button>
        ) : withdrawalType === "duck" ? (
          // <TonButton
          //   onOpen={() => setShow(true)}
          //   onClick={() => setShowWithdrawal(true)}
          //   label="Claim"
          //   walletInclude={["okxTon", "ton"]}
          //   isClaim={data}
          // />
          ""
        ) : (
          <Button
            className="fixed bottom-[6.7rem] rounded-2xl text-black right-6 left-6 h-12 flex justify-center gap-2.5"
            colors="secondary"
            disabled={!withdrawalNum}
            onClick={() => {
              if (!withdrawalList[withdrawalType]?.id) {
                setIsEdit(true);
              }
              setShowWithdrawal(true);
            }}
          >
            {!withdrawalList[withdrawalType]?.id ? (
              `Link ${withdrawalList[withdrawalType]?.name} Exchange ID`
            ) : (
              <div className="flex justify-center items-center gap-1">
                Claim <Image src={ImgDuckBlack} alt="" className="w-6" />{" "}
                {formatNumber(withdrawalNum * 1.2)}
              </div>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
export function WithdrawalList() {
  const {
    setWithdrawalType,
    withdrawalList,
    setShowWithdrawal,
    setIsEdit,
    withdrawalNum,
  } = useAirdrop();

  // const { data } = useExchangeList();

  return (
    <div className="flex flex-col gap-3 mt-3 ">
      {/* <WithdrawalItem
        type="okx"
        icon={ImgCex.src}
        label="Off-Chain Claim"
        withdrawalNum={withdrawalNum * 1.2}
        onClck={() => setWithdrawalType("okx")}
      >
        <WithdrawalItem
          withdrawalNum={withdrawalNum}
          icon={withdrawalList["okx"].logo.src}
          label={
            <>
              <p className="font-bold">
                OKX Exchange
                <span className="ml-2 h-[1.125rem] leading-none px-1.5 font-bold rounded-lg bg-gradient-to-r from-[#FFF363] to-[#FFDC46] text-[#FF7800] text-sm font-[Poppins]">
                  +20%
                </span>
              </p>
              {withdrawalList["okx"].id && (
                <p className="text-xs font-normal mt-1">
                  ID: {withdrawalList["okx"].id}
                </p>
              )}
            </>
          }
          buttonText={withdrawalList["okx"].id ? "Edit" : "Link"}
          className={twMerge(
            "bg-[#191919]",
            !data && "pointer-events-none opacity-50"
          )}
          buttonClick={() => {
            setWithdrawalType("okx");
            setShowWithdrawal(true);
            setIsEdit(true);
          }}
        />
      </WithdrawalItem> */}
      {/* <WithdrawalItem
        type="stake"
        icon={ImgStake.src}
        withdrawalNum={withdrawalNum * 1.35}
        label={
          <>
            <p>Public Mainnet Boost</p>
            <p className="text-white/60 font-normal leading-tight text-xs mt-1">
              Claim on Feb. 5
              <span className="ml-1 h-[1.125rem] px-1.5 font-bold rounded-lg bg-gradient-to-r from-[#FFF363] to-[#FFDC46] text-[#FF7800] text-sm leading-none font-[Poppins]">
                +35%
              </span>
            </p>
          </>
        }
        onClck={() => setWithdrawalType("stake")}
      /> */}

      <WithdrawalItem
        type="duck"
        icon={ImgDuckChain.src}
        label={
          <>
            <p>On-Chain Claim Ended</p>
            <p className="text-white/60 font-normal leading-tight text-xs mt-1">
              The claim period has officially closed.
            </p>
          </>
        }
        withdrawalNum={withdrawalNum}
        onClck={() => setWithdrawalType("duck")}
      />
    </div>
  );
}
export function WithdrawalItem({
  type,
  children,
  label,
  buttonText,
  icon,
  className,
  timestamp,
  withdrawalNum,
  text,
  onClck,
  buttonClick,
}: {
  type?: string;
  children?: React.ReactNode;
  label: React.ReactNode;
  buttonText?: React.ReactNode;
  icon: string;
  className?: string;
  withdrawalNum?: number;
  timestamp?: number;
  text?: React.ReactNode;
  onClck?: () => void;
  buttonClick?: () => void;
}) {
  const { withdrawalType } = useAirdrop();
  return (
    <div
      className={twMerge(
        "p-3 bg-[#191919] rounded-xl w-full cursor-pointer",
        className
        // withdrawalType === type && "border border-[#FFDA00] bg-[#D4D4D41F]",
        // withdrawalType === "stake" && "border-[#FF6003]"
      )}
      onClick={onClck}
    >
      <div className="flex justify-between items-center w-full opacity-60">
        <Icon
          icon={icon}
          label={label}
          iconClass="w-10"
          className="gap-2 font-bold text-sm"
        />
        {/* {buttonText ? (
          <div
            className={twMerge(
              "w-[3.625rem]  h-7 rounded-lg text-sm leading-normal font-bold flex justify-center items-center cursor-pointer",
              buttonText === "Link"
                ? "bg-[#FFDA00] text-black"
                : "bg-white text-black"
              // !withdrawalNum && "pointer-events-none bg-[#999]"
            )}
            onClick={(e: any) => {
              e.stopPropagation();
              buttonClick && buttonClick();
            }}
          >
            {buttonText}
          </div>
        ) : timestamp ? (
          <Countdown
            timestamp={timestamp}
            className="text-[0.625rem] w-6 h-6 rounded"
            splitClassName="mx-0.5"
          />
        ) : text ? (
          text
        ) : (
          <Icon
            icon={ImgDuck.src}
            label={formatNumber(withdrawalNum ?? 0)}
            iconClass="w-5"
            className="text-[#FFDA00] text-sm font-bold"
          />
        )} */}
      </div>
      {children && <div className="flex flex-col gap-2 mt-2">{children}</div>}
    </div>
  );
}
export function WithdrawalDialog({
  open,
  onClose,
  onMutate,
}: {
  open: boolean;
  onClose: () => void;
  onMutate: () => void;
}) {
  const { withdrawalType, isEdit, showWithdrawal } = useAirdrop();
  return (
    <Dialog open={open} onClose={onClose} closeClassName="-mt-3 -mr-3">
      {isEdit && showWithdrawal && <EditDialog onClose={onClose} />}
      {withdrawalType === "stake" && !isEdit && showWithdrawal && (
        <StakeDialog onClose={onClose} onMutate={onMutate} />
      )}
      {withdrawalType != "stake" && !isEdit && showWithdrawal && (
        <CheckDialog onClose={onClose} onMutate={onMutate} />
      )}
    </Dialog>
  );
}
function StakeDialog({
  onClose,
  onMutate,
}: {
  onClose: () => void;
  onMutate: () => void;
}) {
  const [step, setStep] = useState<number>(1);
  const [stakeNum, setStakeNum] = useState<number>(0);
  const { withdrawalNum } = useAirdrop();

  const { trigger: stake } = useStakeAirdrop();

  const boost = async () => {
    setStakeNum(withdrawalNum * 1.35);
    const res = await stake({});
    if (res) {
      await onMutate();
      setStep(2);
    } else {
      setStakeNum(0);
      showError("Error");
    }
  };
  return (
    <div className="flex flex-col gap-2 pb-4">
      <h2 className="text-xl font-bold text-center -mt-6 mb-4">
        {step === 1 ? "Confirm Boost" : "Boost Confirmed!"}
      </h2>
      <div className="flex justify-center items-center gap-3 px-12">
        <Image src={ImgStake1} alt="" className="w-[7.125rem]" />
        <Image src={ImgSuccess} alt="" className="w-6" />
        <Image src={ImgStake2} alt="" className="w-[7.125rem]" />
      </div>
      {step === 1 ? (
        <p className="text-center text-sm font-bold">
          You'll receive an <span className="text-[#FFDA00]">35% bonus</span>,
          increasing your
          <br />
          airdrop to{" "}
          <span className="text-[#FFDA00]">
            {formatNumber(withdrawalNum * 1.35)} $DUCK
          </span>
          . The boosted amount will
          <br />
          be available to claim on{" "}
          <span className="text-[#FFDA00]">5th Feb</span>.
        </p>
      ) : (
        <p className="text-center text-sm font-bold">
          <span className="text-[#FFDA00]">{formatNumber(stakeNum)} $DUCK</span>{" "}
          (+35% Boosted) will be available to <br /> claim on{" "}
          <span className="text-[#FFDA00]">5th Feb</span>.
        </p>
      )}

      <Button
        className="w-full text-black mt-6 rounded-2xl"
        colors="secondary"
        onClick={step === 1 ? () => boost() : onClose}
      >
        {step === 1 ? "Confirm" : "Close"}
      </Button>
    </div>
  );
}
function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-3 py-4 w-full rounded-xl CheckItem flex flex-col gap-4">
      {children}
    </div>
  );
}
function CheckItemT({
  titel,
  label,
  icon,
}: {
  titel: string;
  label: string;
  icon: StaticImageData;
}) {
  return (
    <div className="flex justify-start gap-3">
      <Image src={icon} alt="" className="w-10" />
      <div className="flex flex-col gap-1 ">
        <div className="text-white/60 text-xs leading-[1.125rem]">{titel}</div>
        <div className="text-sm leading-[1.375rem]">{label}</div>
      </div>
    </div>
  );
}
function CheckItemB({
  titel,
  value,
  className,
}: {
  titel: string;
  value: number;
  className?: string;
}) {
  return (
    <div className="flex justify-between items-center text-sm">
      <div>{titel}</div>
      <Icon
        icon={ImgDuck.src}
        label={formatNumber(value)}
        iconClass=""
        className={twMerge("font-bold", className)}
      />
    </div>
  );
}
function CheckDialog({
  onClose,
  onMutate,
}: {
  onClose: () => void;
  onMutate: () => void;
}) {
  const [step, setStep] = useState<number>(1);
  const [collectNum, setCollectNum] = useState<number>(0);
  const { withdrawalNum } = useAirdrop();
  const { claimBindAddress } = useRewordAddress();

  const { trigger: collectCex } = useClaimAirdrop();

  const claim = async () => {
    setCollectNum(withdrawalNum - 50);
    const res = await collectCex({
      collectType: 4,
      airdropAddress: claimBindAddress,
    });
    if (res) {
      await onMutate();
      setStep(2);
    }
  };

  return (
    <div className="flex flex-col gap-6 items-center -mt-2">
      {step === 1 ? (
        <div className="flex flex-col gap-6 items-center w-full">
          <h2 className="font-[EXO2Itaic] font-black text-2xl leading-[1.75rem]">
            CHECK THE DETAILS !
          </h2>
          <CheckItem>
            <CheckItemT label="On-Chain Claim" titel="To:" icon={ImfOffChain} />

            <CheckItemT
              titel="$DUCK Deposit Address:"
              label={formatAddress({
                address: claimBindAddress,
                slices: [10, 10],
              })}
              icon={ImfOffAddress}
            />
          </CheckItem>
          <CheckItem>
            <CheckItemB value={withdrawalNum} titel="Claim Balance:" />
            <CheckItemB value={50} titel="Claim Fee:" />

            <CheckItemB
              value={withdrawalNum - 50}
              titel="Total:"
              className="text-[#FFDA00]"
            />
          </CheckItem>
          <EditTip
            label={
              <p className="text-wrap">
                On-Chain Claim Address{" "}
                <span className="text-[#FFDA00]">cannot be changed</span> after
                claiming for security reasons.
              </p>
            }
          />
          <div className="flex flex-col gap-4 w-full mb-4">
            <div className="flex justify-between items-center gap-2.5">
              <div
                className="flex-grow relative cursor-pointer"
                onClick={() =>
                  openLink("https://t.me/Bridge_StakeBot/Bridge_Stake")
                }
              >
                <Button
                  className="text-black w-full rounded-2xl"
                  colors="secondary"
                >
                  Stake to Earn
                </Button>
                <span className="absolute -top-2 right-0  px-2 rounded-l-lg rounded-tr-lg bg-gradient-to-r from-[#FF5403] to-[#FFBB00] leading-[1.375rem] text-sm font-bold font-[EXO2Itaic]">
                  Up to 60%
                </span>
              </div>

              <Button
                className=" text-black  rounded-2xl"
                colors="secondary"
                disabled={withdrawalNum <= 50}
                onClick={() => claim()}
              >
                Claim
              </Button>
            </div>

            <Button
              className="w-full text-white rounded-2xl bg-[#FFFFFF29]"
              colors="secondary"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col -mt-2 items-center">
          <h2 className="font-bold mb-2 text-xl">Succussfully Claimed!</h2>
          <Image src={ImgCexSuccess} alt="" className="w-[15rem]" />
          <div className="font-bold text-center text-sm mb-6">
            Your On-Chain Claim request has been
            <br />
            submitted.{" "}
            <span className="text-[#FFDA00]">{collectNum} $DUCK</span> tokens
            will
            <br />
            be sent to your wallet shortly.
          </div>
          <Button
            className="w-full text-black  rounded-2xl mb-4"
            colors="secondary"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      )}
    </div>
  );
}
function EditInput({
  type,
  label,
  value,
  isLink,
  errorText,
  onChange,
  inputClassName,
}: {
  type?: string;
  label: string;
  value: string;
  errorText: string | null;
  isLink: boolean;
  onChange: (e: any) => void;
  inputClassName: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-sm leading-tight flex justify-between items-center">
        <div>{label}</div>
        {errorText && (
          <Icon
            icon={ImgError.src}
            label={errorText}
            iconClass="w-[0.875rem]"
            className="text-xs text-[#EC5A5A] leading-tight"
          />
        )}
      </div>
      <div
        className={twMerge(
          "flex justify-between items-center px-4 rounded-xl h-10 bg-[#2A2A2A] hover:border",
          inputClassName
        )}
      >
        <input
          type={type ? type : "text"}
          className="outline-none bg-transparent font-bold  text-sm w-[80%]"
          value={value}
          onChange={(e: any) => onChange(e.target.value)}
        />
        {!isLink && (
          <Image src={ImgEdit} alt="" className="w-[1.125rem] cursor-pointer" />
        )}
      </div>
    </div>
  );
}
export function EditTip({ label }: { label: React.ReactNode }) {
  return (
    <Icon
      icon={ImgTip.src}
      label={label}
      className="text-xs leading-tight text-white/60 items-start"
      iconClass="w-[1.125rem]"
    />
  );
}
function EditDialog({ onClose }: { onClose: () => void }) {
  const {
    withdrawalList,
    withdrawalType,
    setWithdrawalList,
    setShowWithdrawal,
    setIsEdit,
    errorList,
    setErrorList,
  } = useAirdrop();
  const Address = TonWeb.utils.Address;
  const [depositAddress, setDepositAddress] = useState<string>("");
  const [uid, setUid] = useState<string>("");
  const [isLink, setIsLink] = useState<boolean>(true);

  const { trigger: bindExchange } = useBindExchange();
  const { trigger: updataExchange } = useUpdataExchange();

  const selectCex = withdrawalType === "okx" ? "okx" : "bybit";

  const save = async () => {
    if (!Number(uid)) {
      return setErrorList({ ...errorList, uidError: "Invalid UID Input" });
    }
    if (!Address.isValid(depositAddress)) {
      return setErrorList({ ...errorList, addressError: "Invalid Address" });
    }
    let newCex = withdrawalList[selectCex];
    if (!newCex.id) {
      const res = await bindExchange({
        wallet: depositAddress,
        type: newCex.typeId,
        exchangeUniId: uid,
      });
      if (!res) {
        return;
      } else {
        showSucc("ID Binding Successful!");
        newCex.address = depositAddress;
        newCex.id = uid;
        setWithdrawalList({ [selectCex]: newCex, ...withdrawalList });
        setIsEdit(false);
        setShowWithdrawal(true);
      }
    } else {
      const res = await updataExchange({
        wallet: depositAddress,
        type: newCex.typeId,
        exchangeUniId: uid,
      });
      if (!res) {
        return;
      } else {
        showSucc("Save Successful");
        newCex.address = depositAddress;
        newCex.id = uid;
        setWithdrawalList({ [selectCex]: newCex, ...withdrawalList });
        onClose();
      }
    }
  };

  // useEffect(() => {
  //   if (
  //     selectCex &&
  //     withdrawalList[selectCex]?.id &&
  //     withdrawalList[selectCex]?.address
  //   ) {
  //     setIsLink(false);
  //     setDepositAddress(withdrawalList[selectCex]?.address);
  //     setUid(withdrawalList[selectCex]?.id);
  //   }
  // }, [selectCex]);

  return (
    <div className="flex flex-col items-center -mt-3 w-full">
      <div className="flex justify-center items-center gap-1">
        <Image src={withdrawalList[selectCex].logo} alt="" className="w-10" />
        <h2 className="font-bold text-xl">
          Edit Your {withdrawalList[selectCex].name} UID
        </h2>
      </div>

      <div className="flex flex-col gap-4 mt-6 mb-3 w-full">
        <EditInput
          type="number"
          value={uid}
          label={withdrawalList[selectCex].name + " UID"}
          onChange={(e: any) => {
            setErrorList({ ...errorList, uidError: "" });
            setUid(e);
          }}
          isLink={isLink}
          errorText={errorList["uidError"]}
          inputClassName={errorList["uidError"] && "border border-[#EC5A5A]"}
        />
        <EditInput
          value={depositAddress}
          label="Deposit Address(TON Network)"
          onChange={(e: any) => {
            setErrorList({ ...errorList, addressError: "" });
            setDepositAddress(e);
          }}
          isLink={isLink}
          errorText={errorList["addressError"]}
          inputClassName={
            errorList["addressError"] && "border border-[#EC5A5A]"
          }
        />
      </div>
      <div className="flex flex-col gap-3 mb-8 w-full">
        <EditTip
          label={
            <p className="text-wrap">
              Copy the deposit address from the{" "}
              <span className="text-[#FFDA00]">OKX exchange</span>, Not the Web3
              wallet!
            </p>
          }
        />
        <EditTip
          label={
            <p className="text-wrap">
              Make sure the deposit network is{" "}
              <span className="text-[#FFDA00]">TON</span>
            </p>
          }
        />
      </div>
      <div className="flex flex-col gap-4 w-full mb-32">
        <Button
          className="w-full text-black  rounded-2xl"
          colors="secondary"
          disabled={!depositAddress || !uid}
          onClick={() => save()}
        >
          {withdrawalList[selectCex].id ? "Save" : "Continue"}
        </Button>
        <Button
          className="w-full text-white rounded-2xl bg-[#FFFFFF29]"
          colors="secondary"
          onClick={onClose}
        >
          Close
        </Button>
      </div>
    </div>
  );
}
