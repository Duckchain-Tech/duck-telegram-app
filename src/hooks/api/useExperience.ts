import useSWR from "swr";
export interface ExperienceType {
  duckEp: number;
  level: number;
  nextLevelEp: number;
}
export default function useExperienceInfo() {
  return useSWR<ExperienceType>(["/user/experience"]);
}
