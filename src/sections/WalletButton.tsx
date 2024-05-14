// "use client";
// import { twMerge } from "tailwind-merge";
// import Image from "next/image";

// import Button from "@/components/Button";

// import useDevice from "@/hooks/useDevice";

// // import { useWallet, useDisconnect } from "@/sections/wallet/hooks";
// import { formatAddress } from "@/utils/formatAddress";
// import { useRewordAddress } from "@/hooks/api/useRewordBind";

// import { useAirdrop } from "@/hooks/api/useAirdrop";

// import ImgLoginOut from "./images/login_out.svg";

// export default function WalletButton({
//   onClick,
//   onOpen,
//   label,
//   walletInclude,
// }: {
//   onClick: () => void;
//   onOpen: () => void;
//   label: string;
//   walletInclude: string[];
// }) {
//   const { clientWidth } = useDevice();
//   // const { address, wallet, walletList } = useWallet();
//   const isAddress = address && walletInclude.includes(wallet);
//   // const { getDisconnect } = useDisconnect();

//   return (
//     <div
//       className={twMerge(
//         "fixed bottom-[7.5rem] h-12 right-6 left-6 flex justify-between gap-2.5",
//         clientWidth && clientWidth > 765 && "max-w-[440px] mx-auto"
//       )}
//     >
//       <Button
//         className={twMerge(
//           "bg-[#FFDA00] h-12 rounded-2xl text-black w-full text-xl font-bold",
//           isAddress && "w-[12.5rem] px-4 text-base bg-white"
//         )}
//         onClick={
//           !isAddress
//             ? onOpen
//             : () => {
//                 getDisconnect();
//               }
//         }
//       >
//         <div className="flex justify-center items-center gap-2.5">
//           <Image
//             src={isAddress ? walletList[wallet].ico : walletList["duck"].ico}
//             alt=""
