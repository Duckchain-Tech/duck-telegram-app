import { useABIHandle } from "./useABIHandle";

const MintABI = [
	{
		inputs: [{ internalType: "string", name: "tokenURI", type: "string" }],
		name: "mint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function",
	},
];

export function useNFTMintEncode() {
	const { encode, decode } = useABIHandle(MintABI);

	return (amount: any) => encode("mint", [amount]) as `0x${string}`;
}
