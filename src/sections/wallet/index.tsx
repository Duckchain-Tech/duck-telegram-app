// import { useEffect, useState } from "react";
// import Image, { StaticImageData } from "next/image";
// import { twMerge } from "tailwind-merge";

// import TonWeb from "tonweb";

// import { Dialog } from "@/components/Popover/Dialog";

// import { useBalance, useMintData } from "@/hooks/api/useEvent";
// import { showError, showSucc } from "@/components/Popover/Message";

// import { useTonAddress, useTonConnectUI } from "@tonconnect/ui-react";

// import {
//   useWallet,
//   useBindWallet,
//   useIsbind,
//   useAirBindWallet,
//   useAirIsbind,
// } from "./hooks";
// import useSifn from "@/hooks/useSign";

// // import { useSmartAccountStore } from "@/hooks/useSmartAccount";
// // import useConnect from "@/hooks/useConnect";
// import {
//   useRewordBind,
//   useRewordAddress,
//   useClalimBindWallet,
// } from "@/hooks/api/useRewordBind";

// // import { useUniversalUi } from "@/provider/OkxProvider";
// // import { useTonUniversalUi } from "@/provider/OkxTonProvider";

// import ImgParticle from "./images/duck.png";
// import ImgTomo from "./images/tomo.png";
// import ImgOkx from "./images/okx.png";
// import ImgOkxTon from "./images/okxTon.png";
// import ImgTon from "./images/ton.png";
// import ImgDuck from "./images/wallet.svg";

// function WalletItem({
//   label,
//   ico,
//   isDuck,
//   onClick,
// }: {
//   label: React.ReactNode;
//   ico: StaticImageData;
//   isDuck?: boolean;
//   onClick: () => void;
// }) {
//   return (
//     <div
//       className="flex relative flex-col items-center justify-center cursor-pointer gap-3"
//       onClick={onClick}
//     >
//       <Image src={ico} alt="" className="w-20" />
//       <Image
//         src={ImgDuck}
//         alt=""
//         className={twMerge("w-6 absolute -top-1 -right-1", !isDuck && "hidden")}
//       />
//       <span className="text-sm font-medium">{label}</span>
//     </div>
//   );
// }

// export default function ConnectWallet({
//   title,
//   show,
//   onClose,
//   walletInclude,
//   isReword,
//   mutate,
//   className,
//   walletApiType,
// }: {
//   title?: string;
//   show: boolean;
//   onClose: () => void;
//   walletInclude?: string[];
//   isReword?: boolean;
//   mutate?: () => void;
//   className?: string;
//   walletApiType?: string;
// }) {
//   const Address = TonWeb.utils.Address;
//   const { address } = useWallet();
//   const {
//     walletList,
//     setWalletList,
//     wallet,
//     setSelectWallet,
//     ownerAddress,
//     setWallet,
//   } = useWallet();

//   const [signatureOkx, setSignatureOkx] = useState<string>("");

//   const { getBalance } = useBalance();
//   const { setStarBalance } = useMintData();
//   const { sign } = useSifn();

//   const { trigger: isbind } = useIsbind();
//   const { trigger: bind } = useBindWallet();

//   const { trigger: airBind } = useAirBindWallet();
//   const { trigger: isAirbind } = useAirIsbind();

//   const { trigger: rewordBind } = useRewordBind();
//   const { trigger: claimBind } = useClalimBindWallet();
//   const tonAddress = useTonAddress();

//   const {
//     setRewordBindAddress,
//     setRewordBindWallet,
//     setClaimBindAddress,
//     setClaimBindWallet,
//   } = useRewordAddress();

//   const universalUi = useUniversalUi();
//   const tonUniversalUi = useTonUniversalUi();
//   const [tonConnectUI] = useTonConnectUI();

//   // const onConnect = useConnect();
//   const ethereum = window.ethereum;
//   // const smartAddress = useSmartAccountStore((state) => state.smartAddress);

//   const getTonWeb = async (address: string) => {
//     const rawAddress = new Address(address);
//     return {
//       friendlyAddress: rawAddress.toString(true),
//     };
//   };

//   //okx
//   const connectOkx = async () => {
//     if (!universalUi) return;
//     if (universalUi.session) {
//       await universalUi.disconnect();
//     }
//     if (walletApiType === "air") {
//       const session = await universalUi.openModalAndSign(
//         {
//           namespaces: {
//             eip155: {
//               chains: ["eip155:5545"],
//               rpcMap: {
//                 5545: "https://rpc.duckchain.io",
//               },
//               defaultChain: "5545",
//             },
//           },
//           sessionConfig: {
//             redirect: "tg://resolve",
//           },
//         },
//         [
//           {
//             method: "personal_sign",
//             chainId: "eip155:5545",
//             params: ["0x57656c636f6d6520746f204475636b436861696e"],
//           },
//         ]
//       );
//       if (session) {
//         if (session?.namespaces.eip155.accounts[0]) {
//           setWalletList(
//             "okx",
//             session?.namespaces.eip155.accounts[0].split("eip155:5545:")[1]
//           );
//           setSelectWallet("okx");
//           if (isReword) {
//             const res = await rewordBind({
//               walletAddress:
//                 session?.namespaces.eip155.accounts[0].split("eip155:5545:")[1],
//               walletType: walletList["okx"].walletType,
//             });
//             if (res) {
//               setRewordBindAddress(
//                 session?.namespaces.eip155.accounts[0].split("eip155:5545:")[1]
//               );
//               setRewordBindWallet("okx");
//             }
//           }
//         }
//       }
//     } else {
//       const session = await universalUi.openModal({
//         namespaces: {
//           eip155: {
//             chains: ["eip155:5545"],
//             rpcMap: {
//               5545: "https://rpc.duckchain.io",
//             },
//             defaultChain: "5545",
//           },
//         },
//       });
//       if (session) {
//         if (session?.namespaces.eip155.accounts[0]) {
//           setWalletList(
//             "okx",
//             session?.namespaces.eip155.accounts[0].split("eip155:5545:")[1]
//           );
//           setSelectWallet("okx");
//           if (isReword) {
//             const res = await rewordBind({
//               walletAddress:
//                 session?.namespaces.eip155.accounts[0].split("eip155:5545:")[1],
//               walletType: walletList["okx"].walletType,
//             });
//             if (res) {
//               setRewordBindAddress(
//                 session?.namespaces.eip155.accounts[0].split("eip155:5545:")[1]
//               );
//               setRewordBindWallet("okx");
//             }
//           }
//         }
//       }
//     }
//   };
//   //okxTon
//   const connectOkxTon = async () => {
//     if (!tonUniversalUi) return;
//     tonUniversalUi.onStatusChange(async (walletInfo: any | null) => {
//       console.log("walletInfo", walletInfo);
//       if (walletInfo?.account?.address) {
//         const tonAddress = (await getTonWeb(walletInfo?.account?.address))
//           .friendlyAddress;
//         claimBindFun(tonAddress, walletList["okxTon"].walletType, "okxTon");
//       }
//     });
//     await tonUniversalUi.openModal();
//   };
//   //Ton
//   const connectTon = async () => {
//     if (tonAddress) {
//       await tonConnectUI.disconnect();
//       setWallet("ton");
//       await tonConnectUI.openModal();
//     } else {
//       setWallet("ton");
//       await tonConnectUI.openModal();
//     }
//   };
//   //duck
//   const connectDuck = async () => {
//     // try {
//     //   setSelectWallet("duck");
//     //   if (smartAddress) {
//     //     setWalletList("duck", smartAddress);
//     //   } else {
//     //     await onConnect();
//     //   }
//     // } catch (error) {
//     //   console.log((error as Error).message);
//     // }
//   };
//   //tomo
//   const getAddress = async () => {
//     const accounts = await ethereum.request({
//       method: "eth_requestAccounts",
//     });
//     setWalletList("tomo", accounts[0]);
//     setSelectWallet("tomo");
//     if (isReword) {
//       const res = await rewordBind({
//         walletAddress: accounts[0],
//         walletType: walletList["tomo"].walletType,
//       });
//       if (res) {
//         setRewordBindAddress(accounts[0]);
//         setRewordBindWallet("tomo");
//       }
//     }
//   };
//   const connectTomo = async () => {
//     if (walletList["tomo"].address) {
//       setWalletList("tomo", walletList["tomo"].address);
//       setSelectWallet("tomo");
//       if (isReword) {
//         const res = await rewordBind({
//           walletAddress: walletList["tomo"].address,
//           walletType: walletList["tomo"].walletType,
//         });
//         if (res) {
//           setRewordBindAddress(walletList["tomo"].address);
//           setRewordBindWallet("tomo");
//         }
//       }
//     } else {
//       await getAddress();
//     }
//   };
//   //check bind Address
//   const checkBind = async () => {
//     if (walletApiType === "ton") return;
//     if (walletApiType === "air") {
//       if (wallet === "okx") {
//       } else {
//         const res: string[] = await isAirbind({
//           type: walletList[wallet].walletType,
//         });
//         if (!res?.includes(address)) {
//           let signature = await sign(
//             walletList[wallet].wallet,
//             walletList[wallet].address
//           );
//           if (!signature) {
//             showError("Signature Failed");
//             setWalletList("duck", "");
//             setSelectWallet("");
//             return;
//           }
//           const res1 = await airBind({
//             wallet: address,
//             type: walletList[wallet].walletType,
//             signature,
//             smartAddress: wallet === "duck" ? ownerAddress : "",
//           });
//           if (!res1) {
//             showError("Link Failed");
//             setWalletList("duck", "");
//             setSelectWallet("");
//           } else {
//             if (mutate) {
//               showSucc("Link Successful");
//               onClose();
//               await mutate();
//             }
//           }
//         }
//       }
//     } else {
//       const res: string[] = await isbind({
//         type: walletList[wallet].walletType,
//       });
//       if (!res?.includes(address)) {
//         const res1 = await bind({
//           wallet: address,
//           type: walletList[wallet].walletType,
//         });
//         if (!res1) {
//           showError("Link Failed");
//           setWalletList("duck", "");
//           setSelectWallet("");
//         }
//       }
//     }
//   };
//   const claimBindFun = async (
//     walletAddress: string,
//     walletType: number,
//     walletName: any
//   ) => {
//     const res = await claimBind({
//       walletAddress,
//       walletType,
//     });
//     if (res) {
//       setClaimBindAddress(walletAddress);
//       setClaimBindWallet(walletName);
//       onClose();
//     }
//   };

//   const connectSignResponse = async () => {
//     //  await universalUi.on(
//     //   "connect_signResponse",
//     //   async (signResponse: any) => {
//     //     if (signResponse[0]?.result) {
//     //       setSignatureOkx(signResponse[0]?.result);
//     //     }
//     //   }
//     // );
//   };
//   const signOkx = async () => {
//     const res: string[] = await isAirbind({
//       type: walletList["okx"].walletType,
//     });
//     if (signatureOkx && !res?.includes(address)) {
//       console.log(signatureOkx);
//       const res1 = await airBind({
//         wallet: address,
//         type: walletList["okx"].walletType,
//         signature: signatureOkx,
//       });

//       if (!res1) {
//         showError("Link Failed");
//       } else {
//         if (mutate) {
//           showSucc("Link Successful");
//           onClose();
//           mutate();
//         }
//       }
//       setWalletList("duck", "");
//       setSelectWallet("");
//       setSignatureOkx("");
//     }
//   };
//   useEffect(() => {
//     if (address) {
//       onClose();
//       checkBind();
//       if (walletApiType !== "ton") {
//         getBalance(address);
//       }
//     } else {
//       setStarBalance(0);
//     }
//   }, [address]);

//   useEffect(() => {
//     if (tonAddress && wallet === "ton") {
//       claimBindFun(tonAddress, walletList["ton"].walletType, "ton");
//     }
//   }, [tonAddress, wallet]);
//   useEffect(() => {
//     if (
//       address &&
//       wallet === "okx" &&
//       signatureOkx &&
//       walletApiType === "air"
//     ) {
//       signOkx();
//     }
//   }, [address, wallet, signatureOkx]);
//   useEffect(() => {
//     connectSignResponse();
//   }, []);
//   return (
//     <Dialog open={show} onClose={onClose}>
//       <div className="flex justify-center text-white flex-col items-center mb-10 -mt-7">
//         <h2 className="text-2xl font-bold leading-tight">
//           {title ? title : "Connect EVM Wallet"}
//         </h2>
//         <div
//           className={twMerge(
//             "grid grid-cols-3 gap-8 items-start mt-10",
//             walletInclude?.length && `grid-cols-${walletInclude.length}`,
//             className
//           )}
//         >
//           {((walletInclude?.length && walletInclude.indexOf("tomo") !== -1) ||
//             !walletInclude?.length) && (
//             <WalletItem
//               ico={ImgTomo}
//               label="TOMO Wallet"
//               onClick={() => connectTomo()}
//             />
//           )}
//           {((walletInclude?.length && walletInclude.indexOf("duck") !== -1) ||
//             !walletInclude?.length) && (
//             <WalletItem
//               ico={ImgParticle}
//               isDuck={true}
//               label={
//                 <div className="text-center">
//                   Particle <br />
//                   (Duck Wallet)
//                 </div>
//               }
//               onClick={() => connectDuck()}
//             />
//           )}

//           {((walletInclude?.length && walletInclude.indexOf("okx") !== -1) ||
//             !walletInclude?.length) && (
//             <WalletItem
//               ico={ImgOkx}
//               label="OKX Wallet"
//               onClick={() => connectOkx()}
//             />
//           )}
//           {((walletInclude?.length && walletInclude.indexOf("okxTon") !== -1) ||
//             !walletInclude?.length) && (
//             <WalletItem
//               ico={ImgOkxTon}
//               label="OKX Wallet"
//               onClick={() => connectOkxTon()}
//             />
//           )}
//           {((walletInclude?.length && walletInclude.indexOf("ton") !== -1) ||
//             !walletInclude?.length) && (
//             <WalletItem
//               ico={ImgTon}
//               label="TON Connect"
//               onClick={() => connectTon()}
//             />
//           )}
//         </div>
//       </div>
//     </Dialog>
//   );
// }
