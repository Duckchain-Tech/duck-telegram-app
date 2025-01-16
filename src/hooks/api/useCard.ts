import useSWR from "swr";
export interface CardType {
  profession: string;
  image: string;
  description: string;
  duckName: string;
}
export function useCard() {
  return useSWR<CardType>(["/user/get_card_info"]);
}
