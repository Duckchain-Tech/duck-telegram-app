"use client";
import { useState } from "react";
import Image from "next/image";

import { Icon } from "@/sections/Icon";

import { useStarPayment } from "@/hooks/api/useStar";
// import { useWallet } from "@/sections/wallet/hooks";
import { useTestInfo } from "@/hooks/api/useTest";
import { useIsoList, defautIso } from "@/hooks/api/useIso";

import { formatNumberStr } from "@/utils/formatNum";
import { showError } from "@/components/Popover/Message";
import Button from "@/components/Button";

import StarList from "./StarBalance";
// import WalletButton from "@/sections/WalletButton";
import DalogStar from "./DalogStar";
// import ConnectWallet from "@/sections/wallet/index";
import DialogTest from "./DalogTest";
import { ISOSetionHeader, ISOSetionProgress } from "@/sections/ISOSetion/index";

import ImgStarBg from "./images/star_bg.png";
import ImgTestBg from "./images/test_bg.png";
import ImgStar from "./images/star.svg";
import ImgTip from "./images/tip.svg";

export interface PaymentType {
  invoice: string;
  payLink: string;
}

function StarMask({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#191919]  text-white">
      <Image className="w-full" src={ImgStarBg} alt="" priority />
      <div className="flex flex-col gap-2 -mt-[11.5rem]">{children}</div>
    </div>
  );
}
function TestStar({ total, onClick }: { total: number; onClick: () => void }) {
  // const { address } = useWallet();
  // const ShowDialog = () => {
  //   if (!address) return showError(" Wallet Not Connected!");
  //   onClick();
  // };
  return (
    <div
      className="h-[3.125rem] relative my-4 overflow-hidden cursor-pointer"
      // onClick={() => ShowDialog()}
    >
      <Image src={ImgTestBg} alt="" className="w-full h-full" />
      <div className="absolute pl-2 font-[EXO2] w-full font-bold text-black flex justify-center items-end top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        Claim{" "}
        <Icon
          label={
            <span className="text-[#FFA914] text-xl">
              {formatNumberStr(total)}
            </span>
          }
          icon={ImgStar.src}
          iconClass="w-5"
          className="mx-1"
        />
        DuckChain Stars
      </div>
    </div>
  );
}
export default function Star() {
  const [payment, setPayment] = useState<PaymentType | null>(null);
  const startList = [20, 100, 500, 5000];
  const [setlectNum, setSelectNum] = useState<number>(0);
  const [show, setShow] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [showTest, setShowTest] = useState<boolean>(false);

  // const { address, wallet, walletList } = useWallet();
  const { data: testInfo } = useTestInfo();
  const { trigger: getPayment } = useStarPayment();
  const { data: list } = useIsoList();

  // const showStar = async () => {
  //   if (!address || !wallet) return;
  //   const res: any = await getPayment({
  //     type: setlectNum + 1,
  //     walletType: walletList[wallet].walletType,
  //     walletAddress: address,
  //   });
  //   if (res) {
  //     setPayment(res);
  //     setShow(true);
  //   }
  // };
  const closeStar = () => {
    setPayment(null);
    setShow(false);
  };
  return (
    <StarMask>
      <div className="px-6">
        <ISOSetionHeader
          className="mb-4"
          isoItem={list?.length ? list[0] : defautIso}
          isStar={true}
        />
        <div className="w-full h-px bg-white/10 mb-2" />
        <ISOSetionProgress
          progress={
            list?.length ? list[0].star_progress : defautIso.star_progress
          }
          total={list?.length ? list[0].star_total : defautIso.star_total}
          price={list?.length ? list[0].ticket_price : 1}
        />
      </div>

      <div className="flex-grow bg-[#191919] rounded-t-[2rem] p-6 pb-[12rem] mt-2">
        <StarList
          startList={startList}
          setlectNum={setlectNum}
          setSetlectNum={(num: number) => setSelectNum(num)}
        />
        {testInfo && testInfo?.noRewardTestStarTotal > 0 && (
          <TestStar
            onClick={() => setShowTest(true)}
            total={testInfo?.noRewardTestStarTotal ?? 0}
          />
        )}
        <div className="fixed bottom-[7.5rem] right-6 left-6">
          <Icon
            icon={ImgTip.src}
            label="Star Deposit Phase 1 Ended. Stay Tuned For Phase 2!"
            iconClass="w-[1.125rem]"
            className="text-xs mb-4"
          />
          <Button className="btn_shadow w-full flex justify-center items-center bg-[#FFFFFF14] text-white/40 h-14 z-20">
            Deposit Paused
          </Button>
        </div>

        {/* <WalletButton
          onClick={() => showStar()}
          onOpen={() => setOpen(true)}
          label="Deposit"
          walletInclude={["okx", "duck", "tomo"]}
        /> */}
        {/* <ConnectWallet
          show={open}
          onClose={() => setOpen(false)}
          walletInclude={["duck", "tomo", "okx"]}
        /> */}
        <DalogStar
          show={show}
          setlectNum={startList ? startList[setlectNum] : 10}
          onClose={() => closeStar()}
          payment={payment}
        />

        <DialogTest
          show={showTest}
          onClose={() => setShowTest(false)}
          confirmNum={testInfo?.noRewardTestStarTotal ?? 0}
        />
      </div>
    </StarMask>
  );
}
