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

