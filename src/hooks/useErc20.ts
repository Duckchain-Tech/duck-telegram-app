import { useCallback } from "react";

import Erc20 from "./Erc20";

import { useABIHandle } from "./useABIHandle";

export interface ClaimType {
  token: any;
  walletAddress: any;
  amount: any;
  nonce: any;
  deadline: any;
  recordId: any;
  v: any;
  r: any;
  s: any;
}
export function useErc20TransferEncode(toAddress: string) {
  const { encode, decode } = useABIHandle(Erc20);

  return useCallback(
    (amount: any) => encode("transfer", [toAddress, amount]) as `0x${string}`,
    [toAddress]
  );
}

export function useStarTransferEncode() {
  return useErc20TransferEncode("0xc3B4ECFa2D6CB03f1834601c754a1336D4c8D0f0");
}
