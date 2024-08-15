// import Web3 from "web3";

// import { useUniversalUi } from "@/provider/OkxProvider";

// import { useStarTransferEncode } from "./useErc20";

// import { useWallet } from "@/sections/wallet/hooks";
// import { useBalance } from "@/hooks/api/useEvent";
// import { testStarAddress } from "./testStarAbi";
// import { showError, showSucc } from "@/components/Popover/Message";

// export default function useTransfor() {
//   const ethereum = window.ethereum;
//   const universalUi = useUniversalUi();
//   const starTransferEncode = useStarTransferEncode();

//   const web3 = new Web3("https://rpc.duckchain.io");
//   const { address } = useWallet();
//   const { getBalance } = useBalance();
//   const sendtran = async (amount: number) => {
//     const amountHax = web3.utils.toWei(amount, "mwei");
//     try {
//       const res = await ethereum.request({
//         method: "eth_signETHTransaction",
//         params: [
//           {
//             from: address,
//             to: testStarAddress,
//             chainId: "5545",
//             data: starTransferEncode(amountHax),
//           },
//         ],
//       });
//       if (!res?.result) {
//         showError(res?.message);
//       }
//       if (res) {
//         // web3.eth
//         //   .sendSignedTransaction(res.result)
//         //   .on("transactionHash", (hash) => {
//         //     console.log("Transaction hash:", hash);
//         //   })
//         //   .on("receipt", async (receipt) => {
//         //     console.log("Transaction receipt:", receipt);
//         //     showSucc("Transaction submitted");
//         //     await getBalance(address);
//         //   })
//         //   .on("error", (error) => {
//         //     showError("Transaction failed");
//         //     console.error("Error:", error);
//         //   });
//       }
//     } catch (error) {
//       showError("Transaction error");
//       console.log(error);
//     }
//   };
//   const sendOkx = async (amount: number) => {
//     if (!universalUi) return;

//     const amountHax = web3.utils.toWei(amount, "mwei");
//     const data = {
//       method: "eth_sendTransaction",
//       params: [
//         {
//           from: address,
//           to: testStarAddress,
//           value: "0x0",
//           data: starTransferEncode(amountHax),
//         },
//       ],
//     };

//     var sendTransactionResult = await universalUi.request(data, "eip155:5545");
//     console.log(sendTransactionResult);
//     await getBalance(address);
//   };
//   return { sendtran, sendOkx };
// }
