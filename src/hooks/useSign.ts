// import Web3 from "web3";

// import { useUniversalUi } from "@/provider/OkxProvider";
// // import { useEthereum } from "@particle-network/auth-core-modal";

// import { useStarTransferEncode } from "./useErc20";

// import { useWallet } from "@/sections/wallet/hooks";
// import { testStarAddress } from "./testStarAbi";
// import { showError, showSucc } from "@/components/Popover/Message";

// export default function useSifn() {
//   const ethereum = window.ethereum;
//   const universalUi = useUniversalUi();
//   // const { signMessage } = useEthereum();
//   const web3 = new Web3("https://rpc.duckchain.io");

//   const sign = async (tgWalletType: string, address: string) => {
//     if (tgWalletType == "duck") {
//       // return await signMessage("Welcome to DuckChain");
//     } else if (tgWalletType == "tomo") {
//       const userSignTomo = await ethereum.request({
//         method: "personal_sign",
//         params: ["Welcome to DuckChain", web3.utils.toChecksumAddress(address)],
//       });

//       if (userSignTomo) {
//         return userSignTomo.result;
//       }
//     }
//     // else if (tgWalletType == "okx") {
//     //   return await universalUi.request({
//     //     method: "personal_sign",
//     //     chainId: "eip155:5545",
//     //     params: ["Welcome to DuckChain", address],
//     //   });
//     // }
//   };
//   return { sign };
// }
