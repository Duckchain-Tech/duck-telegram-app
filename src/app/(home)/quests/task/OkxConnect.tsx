// "use client";
// import { useEffect, useState } from "react";
// import Image, { StaticImageData } from "next/image";
// import { twMerge } from "tailwind-merge";

// import {
//   useIsfinished,
//   useCollecttion,
//   useOkxBind,
//   useOkxIsBind,
// } from "./hooks";
// // import { useUniversalUi } from "@/provider/OkxProvider";
// import { showSucc } from "@/components/Popover/Message";

// import Button from "@/components/Button";
// import { Icon } from "@/sections/Icon";

// import ImgSuccess from "./images/success.svg";

// import ImgDuckToken from "@/app/assets/images/duck_token.svg";

// interface TonConnectType {
//   connectName: string;
//   label: string;
//   integral: string;
//   ico: StaticImageData;
//   taskId: string;
//   className?: string;
// }
// export default function OkxConnect(props: TonConnectType) {
//   const { connectName, label, integral, ico, taskId, className } = props;
//   const { data: isFinished, mutate: upData } = useIsfinished(taskId);
//   const { trigger: collecttion } = useCollecttion();
//   const { data } = useOkxIsBind();
//   const { trigger: OkxBind } = useOkxBind();
//   const [address, setAddress] = useState<string>("");

//   // const universalUi = useUniversalUi();

//   const connect = async () => {
//     if (!universalUi) return;
//     if (universalUi.session) {
//       await universalUi.disconnect();
//     }
//     const session = await universalUi.openModal({
//       namespaces: {
//         eip155: {
//           chains: ["eip155:5545"],
//           rpcMap: {
//             5545: "https://rpc.duckchain.io",
//           },
//           defaultChain: "5545",
//         },
//       },
//     });
//     if (session) {
//       if (session?.namespaces.eip155.accounts[0]) {
//         setAddress(
//           session?.namespaces.eip155.accounts[0].split("eip155:5545:")[1]
//         );
//       }
//     }
//   };
//   const bind = async () => {
//     if (!data) {
//       await OkxBind({ wallet: address });
//     } else {
//       await collecttion({ taskId: taskId, walletAddress: address });
//     }
//     showSucc(`DUCK +${integral}`, 2000, "duck");
//     await upData();
//   };
//   useEffect(() => {
//     if (address && isFinished === 1) {
//       bind();
//     }
//   }, [address, isFinished]);
//   return (
//     <div
//       className={twMerge(
//         "flex items-center px-3 py-2.5  rounded-xl mt-2 bg-[#D4D4D41F]",
//         className
//       )}
//     >
//       <Image src={ico} alt="" className="w-9 rounded-full" />
//       <div className="ml-4 w-full font-medium  flex-1 text-sm text-white leading-none ">
//         <p>{label}</p>
//         <Icon
//           icon={ImgDuckToken.src}
//           label={`+${integral}`}
//           className="text-[#FFDA00] font-bold text-base mt-1"
//           iconClass="w-5"
//         />
//       </div>
//       {isFinished && isFinished === 2 ? (
//         <Image src={ImgSuccess} alt="" className="w-10" />
//       ) : (
//         <Button
//           size="small"
//           loadingClass="w-5"
//           className="rounded-lg w-[3.625rem] pb-0.5 h-7  bg-white"
//           onClick={() => connect()}
//         >
//           <span className="font-bold font-[Poppins] text-sm text-[#0D0C00]">
//             Go
//           </span>
//         </Button>
//       )}
//     </div>
//   );
// }
