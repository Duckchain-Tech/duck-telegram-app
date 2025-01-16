// import { useEffect, useState } from "react";

// import {
//   useEventInfo,
//   useBalance,
//   useMintData,
//   useOwnerNft,
//   usePrice,
//   useLocked,
// } from "@/hooks/api/useEvent";

// // import { AAWrapProvider, SendTransactionMode } from "@particle-network/aa";

// import Web3 from "web3";
// import { Web3Provider } from "@ethersproject/providers";
// import { parseUnits, parseEther, formatEther } from "@ethersproject/units";
// import { showSucc } from "@/components/Popover/Message";

// import { useStarTransferEncode } from "./useErc20";
// // import { useSmartAccountStore } from "./useSmartAccount";

// import { testStarAddress } from "./testStarAbi";

// export default function useAAOption() {
//   // const { trigger: getprice } = usePrice();

//   const { getBalance } = useBalance();

//   // const smartAccount = useSmartAccountStore((state) => state.smartAccount);
//   // const smartAddress = useSmartAccountStore((state) => state.smartAddress);

//   const starTransferEncode = useStarTransferEncode();

//   const getOption = async (type: string, amount: number, fee?: string) => {
//     // if (!smartAccount) return;
//     // if (!smartAddress) return;
//     let txs = [];
//     // if (type === "star") {
//     //   if (!fee || fee === "0") return;
//     //   console.log(fee);
//     //   console.log(parseUnits((amount + Number(fee)).toString(), 6));
//     //   txs = [
//     //     {
//     //       to: testStarAddress,
//     //       value: "0x0",
//     //       data: starTransferEncode(
//     //         parseUnits((amount + Number(fee)).toString(), 6)
//     //       ),
//     //     },
//     //   ];
//     // } else {
//     // console.log(parseUnits(amount.toString(), 6));
//     txs = [
//       {
//         to: testStarAddress,
//         value: "0x0",
//         data: starTransferEncode(parseUnits(amount.toString(), 6)),
//       },
//     ];
//     // }

//     // const feeQuotesResult = await smartAccount.getFeeQuotes(txs);

//     // let gaslessUserOp = null;
//     // let gaslessUserOpHash = null;
//     // if (type === "star") {
//     //   gaslessUserOp = feeQuotesResult.verifyingPaymasterGasless?.userOp;
//     //   gaslessUserOpHash = feeQuotesResult.verifyingPaymasterGasless?.userOpHash;

//     //   console.log(gaslessUserOp, gaslessUserOpHash);
//     // } else {
//     //   gaslessUserOp = feeQuotesResult.verifyingPaymasterNative?.userOp;
//     //   gaslessUserOpHash = feeQuotesResult.verifyingPaymasterNative?.userOpHash;
//     // }

//     // console.log(feeQuotesResult, gaslessUserOp, gaslessUserOpHash);

//     // if (gaslessUserOp && gaslessUserOpHash) {
//     //   const txHash = await smartAccount.sendUserOperation({
//     //     userOp: gaslessUserOp,
//     //     userOpHash: gaslessUserOpHash,
//     //   });

//     //   console.log(`Transaction sent! Hash: ${txHash}`);
//     //   showSucc("Transaction submitted");

//     //   await getBalance(smartAddress);
//     // }
//   };
//   // const getFee = async () => {
//   //   if (!smartAccount) return;
//   //   const price: any = await getprice({});
//   //   if (!price) return "0";
//   //   let txs = [];
//   //   txs = [
//   //     {
//   //       to: testStarAddress,
//   //       value: "0x0",
//   //       data: starTransferEncode(parseUnits("1", 6)),
//   //     },
//   //   ];
//   //   const feeQuotesResult = await smartAccount.getFeeQuotes(txs);
//   //   const fee = formatEther(
//   //     feeQuotesResult?.verifyingPaymasterNative?.feeQuote?.fee
//   //       ? feeQuotesResult?.verifyingPaymasterNative?.feeQuote?.fee
//   //       : "0"
//   //   );
//   //   console.log(fee);

//   //   const starNum = (
//   //     ((price?.price ? price?.price : 0) * Number(fee)) /
//   //     0.015
//   //   ).toFixed(3);
//   //   return starNum;
//   // };

//   return { getOption };
//   // return { getOption, getFee };
// }
