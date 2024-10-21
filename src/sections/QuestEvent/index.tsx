// "use client";
// import { useState } from "react";
// import Image from "next/image";
// import { twMerge } from "tailwind-merge";

// import {
//   EventListType,
//   useEventDaily,
//   useEventOneTime,
// } from "@/app/(home)/quests/task/hooks";

// // import { useWallet, useDisconnect } from "@/sections/wallet/hooks";
// import { formatAddress } from "@/utils/formatAddress";
// import { openLink } from "@/utils/share";
// import { showSucc, showWarn } from "@/components/Popover/Message";
// import Clipboard from "@/components/Clipboard";

// // import ConnectWallet from "@/sections/wallet/index";
// import Button from "@/components/Button";
// import { Token, Icon } from "../Icon";

// import ImgLoginOut from "./image/login_out.svg";
// import ImgTitleBg from "./image/quest_titlebg.png";
// import ImgTon from "@/app/assets/images/ton.png";
// import ImgBridge from "./image/bridge.svg";
// import ImgOkx from "./image/okx.png";
// import ImgGuidepoint from "@/app/assets/images/point_guide.svg";
// import ImgSuccess from "@/app/(home)/quests/task/images/success.svg";
// import ImgCopyWhite from "./image/copy.svg";

// function QuestEventTip({ type }: { type: number }) {
//   if (type === 7)
//     return (
//       <div className="text-black font-bold flex justify-center gap-1 items-center">
//         Hold at least{" "}
//         <Token
//           icon={ImgTon.src}
//           name="2.5 TON for one day"
//           className="gap-1 text-base"
//           iconClass="w-5"
//         />
//       </div>
//     );
//   if (type === 8)
//     return (
//       <div className="text-black font-bold flex justify-center gap-1 items-center">
//         Bridge at least{" "}
//         <Token
//           icon={ImgTon.src}
//           name="5 TON"
//           className="gap-1 text-base"
//           iconClass="w-5"
//         />
//       </div>
//     );
//   if (type === 10 || type == 9) {
//     return (
//       <div className="text-black font-bold flex justify-center gap-1 items-center">
//         Staking not completed.
//       </div>
//     );
//   }
//   return (
//     <div className="text-black font-bold flex justify-center gap-1 items-center">
//       Bridge at least{" "}
//       <Token
//         icon={ImgTon.src}
//         name="2.5 TON"
//         className="gap-1 text-base"
//         iconClass="w-5"
//       />
//     </div>
//   );
// }
// function QuestEventTitle() {
//   return (
//     <div className="relative flex justify-center items-center gap-2 py-2.5 bg-[#0099FF4D] rounded-lg border border-[#00C3FFB2]">
//       <Image
//         src={ImgTitleBg}
//         alt=""
//         className="w-[20.5rem] absolute top-1 left-1.5 select-none"
//       />
//       Earn up to{" "}
//       <Token
//         icon={ImgTon.src}
//         name="10 TON"
//         className="text-[#2AB8FF] gap-1 text-base  font-semibold"
//         iconClass="w-[1.125rem]"
//       />
//       each week!
//     </div>
//   );
// }
// function QuestEventGuide() {
//   return (
//     <div className="flex justify-between items-center mb-2">
//       <h2 className="text-lg font-bold leading-[2rem]">Tasks</h2>
//       <div className="flex justify-end items-center relative z-20 gap-1 cursor-pointer">
//         <Image src={ImgBridge} alt="" className="w-4 select-none" />
//         <span
//           className="text-[#FFDA00] text-sm font-semibold leading-none border-b border-[#FFDA00]"
//           onClick={() => openLink("https://t.me/DuckChain_Bridge_bot/bridge")}
//         >
//           Bridge Mini App
//         </span>
//         <Image src={ImgGuidepoint} alt="" className="w-4" />
//       </div>
//     </div>
//   );
// }
// export interface TaskBaseType {
//   taskId: number;
//   icon_url?: string;
//   icon_token?: string;
//   integral?: number;
//   content?: string;
//   done?: boolean;
//   className?: string;
//   disabled?: boolean;
//   buttonClick: () => void;
// }

// function QuestEventItem(props: TaskBaseType) {
//   const {
//     taskId,
//     content,
//     done,
//     integral,
//     icon_url,
//     icon_token,
//     buttonClick,
//     className,
//     disabled,
//   } = props;

//   return (
//     <div
//       className={twMerge(
//         "flex items-center px-3 py-2.5  rounded-xl mt-2 bg-[#D4D4D41F]"
//       )}
//     >
//       <img src={icon_url} alt="" className="w-9 rounded-full" />
//       <div className="ml-4 w-full font-medium  flex-1 text-sm text-white leading-none ">
//         <div className="flex justify-start items-end gap-2">
//           {content}{" "}
//           {(taskId === 6 || taskId === 8) && (
//             <Token
//               icon={ImgTon.src}
//               name={taskId === 8 ? "5 TON" : "2.5 TON"}
//               className="gap-1 text-xs font-semibold text-[#2AB8FF]"
//               iconClass="w-3"
//             />
//           )}
//         </div>
//         <Icon
//           icon={icon_token ?? ""}
//           label={`+${integral}`}
//           className="text-[#FFDA00] font-bold text-base mt-1"
//           iconClass="w-5"
//         />
//       </div>
//       {done ? (
//         <Image src={ImgSuccess} alt="" className="w-10" />
//       ) : (
//         <Button
//           size="small"
//           colors="secondary"
//           loadingClass="w-5"
//           className="rounded-lg w-[3.625rem] pb-0.5 h-7 "
//           disabled={disabled}
//           onClick={buttonClick}
//         >
//           <span className="font-semibold font-[Poppins] text-sm text-[#0D0C00]">
//             Verify
//           </span>
//         </Button>
//       )}
//     </div>
//   );
// }
// function QuestEventList({
//   eventTaskList,
//   eventTaskinfo,
//   updata,
// }: {
//   eventTaskList: EventListType[];
//   eventTaskinfo: number[];
//   updata: () => void;
// }) {
//   const { trigger: eventDaily } = useEventDaily();
//   const { trigger: eventOneTime } = useEventOneTime();
//   // const { address, wallet, walletList } = useWallet();
//   // const isOkx = address && wallet === "okx";

//   return (
//     <div className="">
//       {eventTaskList.map((item, index) => {
//         const FinishWEvent = async () => {
//           if (item.isOpen === 4) {
//             const res = await eventDaily({
//               taskId: item.id,
//               walletType: walletList[wallet].walletType,
//               walletAddress: address,
//             });
//             if (res) {
//               await updata();
//               showSucc(`+${item.amount}`, 2000, "egg");
//             } else {
//               showWarn(QuestEventTip({ type: item.id }));
//             }
//           } else if (item.isOpen === 5) {
//             const res = await eventOneTime({
//               taskId: item.id,
//               walletType: walletList[wallet].walletType,
//               walletAddress: address,
//             });
//             if (res) {
//               await updata();
//               showSucc(`+${item.amount}`, 2000, "star");
//             } else {
//               showWarn(QuestEventTip({ type: item.id }));
//             }
//           }
//         };
//         return (
//           <QuestEventItem
//             key={index}
//             disabled={!isOkx}
//             taskId={item.id}
//             content={item.content}
//             integral={item.amount}
//             icon_url={item.projectIconUrl}
//             icon_token={item.rewardIconUrl}
//             done={eventTaskinfo.includes(item.id)}
//             buttonClick={() => FinishWEvent()}
//           />
//         );
//       })}
//     </div>
//   );
// }
// function QuestEventWallet({ onClick }: { onClick: () => void }) {
//   const { address, wallet } = useWallet();

//   const isOkx = address && wallet === "okx";

//   const { getDisconnect } = useDisconnect();
//   return (
//     <div className="mt-3.5">
//       <p className="font-[Poppins] font-medium text-xs leading-tight text-white/60 text-center mb-3">
//         *This event is only available via OKX Wallet
//       </p>
//       <div className="flex justify-between items-center gap-2 my-2 mx-2">
//         <Button
//           className="flex-grow h-9 text-[#0D0C00] bg-white flex justify-center items-center rounded-lg px-0"
//           onClick={() => {
//             isOkx ? getDisconnect() : onClick();
//           }}
//         >
//           <div className="flex justify-center items-center">
//             <Token
//               icon={ImgOkx.src}
//               className="flex justify-center items-center text-base gap-2.5"
//               name={
//                 isOkx
//                   ? formatAddress({ address: address, slices: [5, 11] })
//                   : "Connect OKX Wallet"
//               }
//               iconClass="w-7"
//             />
//             {isOkx && (
//               <Image
//                 src={ImgLoginOut}
//                 alt=""
//                 className="w-5 select-none ml-2.5"
//               />
//             )}
//           </div>
//         </Button>
//         {isOkx && (
//           <Clipboard text={address} tip="Address copied to clipboar">
//             <div className="w-[3.75rem] h-[2.125rem] cursor-pointer flex justify-center items-center rounded-lg bg-white/10 border border-white/10">
//               <Image src={ImgCopyWhite} alt="" className="w-5 select-none" />
//             </div>
//           </Clipboard>
//         )}
//       </div>
//     </div>
//   );
// }
// export default function QuestEvent({
//   eventTaskList,
//   eventTaskinfo,
//   updata,
// }: {
//   eventTaskList: EventListType[];
//   eventTaskinfo: number[];
//   updata: () => void;
// }) {
//   const [open, setOpen] = useState<boolean>(false);
//   return (
//     <div className="text-white font-[EXO2]">
//       {/* <QuestEventTitle /> */}
//       <QuestEventWallet onClick={() => setOpen(true)} />
//       <QuestEventGuide />
//       <QuestEventList
//         eventTaskList={eventTaskList}
//         eventTaskinfo={eventTaskinfo}
//         updata={updata}
//       />
//       {/* <ConnectWallet
//         show={open}
//         onClose={() => setOpen(false)}
//         walletInclude={["okx"]}
//       /> */}
//     </div>
//   );
// }
