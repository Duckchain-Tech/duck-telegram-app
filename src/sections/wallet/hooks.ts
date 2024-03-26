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

