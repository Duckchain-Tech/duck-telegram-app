import { useMemo } from "react";

import { Interface } from "@ethersproject/abi";
import { BytesLike } from "@ethersproject/bytes";

export const useABIHandle = (ABI: any) => {
  const contractInterface = useMemo(() => new Interface(ABI), [ABI]);

  const encode = (methodName: string, options?: any[]) => {
    const fragment = contractInterface.getFunction(methodName);
    return contractInterface.encodeFunctionData(fragment, options);
  };

  const decode = (methodName: string, data: BytesLike) => {
    const fragment = contractInterface.getFunction(methodName);
    return contractInterface.decodeFunctionResult(fragment, data);
  };

  return { encode, decode };
};
