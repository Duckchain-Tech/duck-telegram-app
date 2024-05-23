import { create } from "zustand";
import { StaticImageData } from "next/image";
import useSWRMutation from "swr/mutation";
import request from "@/utils/request";

// import { useConnect } from "@particle-network/auth-core-modal";
// import { useUniversalUi } from "@/provider/OkxProvider";
import { useTonConnectUI } from "@tonconnect/ui-react";

import ImgWallet from "./images/wallet.svg";
import ImgOkx from "./images/okx.svg";
import ImgTomo from "./images/tomo.svg";
import ImgTon from "./images/ton_wallet.png";
import ImgDuckParticle from "./images/duck_particle.png";

// export type Wallet = "okx" | "tomo" | "duck" | "okxTon" | "ton";

// interface WalletData {
//   address: string;
//   wallet: string;
//   ico: StaticImageData;
//   logo: StaticImageData;
//   walletType: number;
//   walletName: string;
// }

// interface WalletListType {
//   okx: WalletData;
//   tomo: WalletData;
//   duck: WalletData;
//   okxTon: WalletData;
//   ton: WalletData;
// }
// export function useDisconnect() {
//   // const { disconnect } = useConnect();
//   const universalUi = useUniversalUi();
//   const ethereum = window.ethereum;
//   const [tonConnectUI] = useTonConnectUI();

//   const { setWalletList, wallet, setSelectWallet } = useWallet();

//   const getDisconnect = async () => {
//     try {
//       if (wallet === "duck") {
//         // await disconnect();
//       } else if (wallet === "tomo") {
//         await ethereum.disconnect();
//       } else if (wallet === "ton") {
//         await tonConnectUI.disconnect();
//       } else {
//         await universalUi.disconnect();
//       }
//       setWalletList("duck", "");
//       setSelectWallet("");
//     } catch (error) {
//       console.error("wallet", error);
//     }
//   };
//   return { getDisconnect };
// }

// export const useWallet = create<{
//   walletList: WalletListType;
//   ownerAddress: string;
//   address: string;
//   wallet: Wallet;
//   selectWallet: string;
//   setWalletList: (wallet: Wallet, address: string) => void;
//   setOwnerAddress: (ownerAddress: string) => void;
//   setAddress: (address: string) => void;
//   setWallet: (wallet: Wallet) => void;
//   setSelectWallet: (selectWallet: string) => void;
// }>((set) => ({
//   walletList: {
//     okx: {
//       address: "",
//       wallet: "okx",
//       ico: ImgOkx,
//       walletType: 3,
//       logo: ImgOkx,
//       walletName: "OKX Wallet",
//     },
//     tomo: {
//       address: "",
//       wallet: "tomo",
//       ico: ImgTomo,
//       walletType: 7,
//       logo: ImgTomo,
//       walletName: "TOMO Wallet",
//     },
//     duck: {
//       address: "",
//       wallet: "duck",
//       ico: ImgWallet,
//       walletType: 2,
//       logo: ImgDuckParticle,
//       walletName: "Particle Wallet",
//     },
//     okxTon: {
//       address: "",
//       wallet: "okxTon",
//       ico: ImgOkx,
//       walletType: 8,
//       logo: ImgOkx,
//       walletName: "OKX TON Wallet",
//     },
//     ton: {
//       address: "",
//       wallet: "ton",
//       ico: ImgTon,
//       walletType: 9,
//       logo: ImgTon,
//       walletName: "TON Wallet",
//     },
//   },
//   ownerAddress: "",
//   address: "",
//   wallet: "duck",
//   selectWallet: "",

//   setWalletList: (wallet, address) =>
//     set((state) => ({
//       walletList: {
//         ...state.walletList,
//         [wallet]: { ...state.walletList[wallet], address },
//       },
//       address,
//       wallet,
//     })),
//   setOwnerAddress: (ownerAddress) => set({ ownerAddress }),
//   setAddress: (address) => set({ address }),
//   setWallet: (wallet) => set({ wallet }),
//   setSelectWallet: (selectWallet) => set({ selectWallet }),
// }));
// export function useBindWallet() {
//   return useSWRMutation<boolean, any, string, { wallet: string; type: number }>(
//     "/transport/wallet/bind",
//     async (url, options) => await request<boolean>(url, { body: options.arg })
//   );
// }
// export function useIsbind() {
//   return useSWRMutation<string[], any, string, { type: number }>(
//     "/transport/wallet/bind/address",
//     async (url, options) => {
//       const response = await request<string[] | false>(url, {
//         body: options.arg,
//       });
//       return response || [];
//     }
//   );
// }

// export function useAirBindWallet() {
//   return useSWRMutation<
//     boolean,
//     any,
//     string,
//     { wallet: string; type: number; signature: string; smartAddress?: string }
//   >(
//     "/airdrop/wallet/bind",
//     async (url, options) => await request<boolean>(url, { body: options.arg })
//   );
// }
// export function useAirIsbind() {
//   return useSWRMutation<string[], any, string, { type: number }>(
//     "/airdrop/wallet/bind/address",
//     async (url, options) => {
//       const response = await request<string[] | false>(url, {
//         body: options.arg,
//       });
//       return response || [];
//     }
//   );
// }
