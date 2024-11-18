// import { useEffect, useState } from "react";
// import { create } from "zustand";

// import { Duckchain } from "@particle-network/chains";
// import { SmartAccount } from "@particle-network/aa";
// import {
//   useAuthCore,
//   useConnect,
//   useEthereum,
// } from "@particle-network/auth-core-modal";

// import { useWallet } from "@/sections/wallet/hooks";

// import PARTICLE from "@/constants/particle";

// interface SmartAccountStore {
//   smartAccount: SmartAccount | null;
//   ownerAddress: string | null;
//   smartAddress: string | null;
// }

// export const useSmartAccountStore = create<
//   SmartAccountStore & {
//     updateSmartAccount: (smartAccount: Partial<SmartAccountStore>) => void;
//   }
// >((set) => ({
//   smartAccount: null,
//   ownerAddress: null,
//   smartAddress: null,
//   updateSmartAccount: (store) => set({ ...store }),
// }));

// export default function useSmartAccount() {
//   const { provider } = useEthereum();
//   const { userInfo } = useAuthCore();
//   const { connectionStatus, disconnect } = useConnect();
//   const { updateSmartAccount, ...other } = useSmartAccountStore();

//   const { setWalletList, selectWallet, setOwnerAddress } = useWallet();

//   const [checked, setChecked] = useState<boolean>(false);

//   const getSmartAccount = async () => {
//     try {
//       const smartAccount = new SmartAccount(provider, {
//         ...PARTICLE,
//         aaOptions: {
//           accountContracts: {
//             SIMPLE: [
//               {
//                 version: "2.0.0",
//                 chainIds: [Duckchain.id],
//               },
//             ],
//           },
//         },
//       });

//       const ownerAddress = await smartAccount.getOwner();
//       setOwnerAddress(ownerAddress);
//       const smartAddress = await smartAccount.getAddress();

//       if (selectWallet === "duck") {
//         smartAddress && setWalletList("duck", smartAddress);
//       }

//       updateSmartAccount({ smartAccount, ownerAddress, smartAddress });
//     } catch (error) {
//       console.error("Failed to initialize smart account:", error);
//     }
//   };

//   useEffect(() => {
//     if (!provider || !checked) return;
//     getSmartAccount();
//   }, [provider, checked]);

//   useEffect(() => {
//     if (connectionStatus !== "connected" || !userInfo || !Telegram) return;
//     console.log(
//       // @ts-ignore
//       userInfo.telegram_id,
//       Telegram.WebApp.initDataUnsafe.user?.id
//     );

//     if (
//       // @ts-ignore
//       userInfo.telegram_id ===
//       Telegram.WebApp.initDataUnsafe.user?.id.toString()
//     ) {
//       setChecked(true);
//     } else {
//       disconnect();
//       // setChecked(true);
//     }
//   }, [userInfo, typeof Telegram]);

//   return other;
// }
