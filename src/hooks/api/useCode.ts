import useSWR from "swr";
interface InvideType {
  boxesEarned: number;
  friend_recharge_total: string;
  inviteCode: string;
  main_invite_total: number;
}
export function useInviteCode() {
  return useSWR<InvideType>(["/user/get_invite_info"]);
}
