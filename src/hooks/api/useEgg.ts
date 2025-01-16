import useSWR from "swr";
export interface EggItem {
  Id: number;
  propertyTaskId: number;
  amount: string;

  status: number;
  createAt: number;
}
export function useEggRecords() {
  return useSWR<EggItem[]>(["/property/eggs/records"]);
}
