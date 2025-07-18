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
//             className="w-6"
//           />
//           <p className="text-base">
//             {isAddress ? formatAddress({ address: address }) : "Connect Wallet"}
//           </p>
//           <Image
//             src={ImgLoginOut}
//             alt=""
//             className={twMerge("w-6", !isAddress && "hidden")}
//           />
//         </div>
//       </Button>
//       <Button
//         className={twMerge(
//           "bg-[#FFDA00] text-black h-12 rounded-2xl w-[7.875rem] px-0",
//           !isAddress && "hidden"
//         )}
//         onClick={onClick}
//       >
//         {label}
//       </Button>
//     </div>
//   );
// }
// export function TonButton({
//   onClick,
//   onOpen,
//   label,
//   walletInclude,
//   isClaim,
// }: {
//   onClick: () => void;
//   onOpen: () => void;
//   label: string;
//   walletInclude: string[];
//   isClaim: boolean | undefined;
// }) {
//   const { clientWidth } = useDevice();
//   const { walletList } = useWallet();
//   const { withdrawalNum } = useAirdrop();

//   const {
//     claimBindAddress,
//     claimBindWallet,
//     setClaimBindAddress,
//     setClaimBindWallet,
//   } = useRewordAddress();
//   const isAddress = claimBindAddress && walletInclude.includes(claimBindWallet);
//   const { getDisconnect } = useDisconnect();

//   return (
//     <div
//       className={twMerge(
//         "fixed bottom-[6.7rem] h-12 right-6 left-6 flex justify-between gap-2.5",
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
//                 if (!isClaim) {
//                   getDisconnect();
//                   setClaimBindAddress("");
//                   setClaimBindWallet("duck");
//                 }
//               }
//         }
//       >
//         <div className="flex justify-center items-center gap-2.5">
//           <Image
//             src={
//               isAddress
//                 ? walletList[claimBindWallet].ico
//                 : walletList["duck"].ico
//             }
//             alt=""
//             className="w-6"
//           />
//           <p className="text-base">
//             {isAddress
//               ? formatAddress({ address: claimBindAddress })
//               : "Connect Wallet"}
//           </p>
//           {!isClaim && (
//             <Image
//               src={ImgLoginOut}
//               alt=""
//               className={twMerge("w-6", !isAddress && "hidden")}
//             />
//           )}
//         </div>
//       </Button>
//       <Button
//         colors="secondary"
//         className={twMerge(
//           "text-black h-12 rounded-2xl w-[7.875rem] px-0",
//           !isAddress && "hidden"
//         )}
//         disabled={!withdrawalNum}
//         onClick={onClick}
//       >
//         {label}
//       </Button>
//     </div>
//   );
// }
