"use client";
import { useEffect } from "react";
import useSWR from "swr";
import { create } from "zustand";

import { WorldStateType, WorldMedialType } from "@/hooks/api/useEvent";

export interface listThType {
  label: string;
  ico: string;
}
interface EcosystemType {
  [key: string]: EcosystemItemType;
}
interface EcosystemItemType {
  partnerSymbol: string;
  data: EcosystemItemData[];
}
export interface EcosystemItemData {
  project_id: number;
  project_name: string;
  project_tip: string;
  project_ico: string;
  project_content: string;
  project_detail: string;
  project_symbol: string;
  action: string;
  project_state: WorldStateType[];
  project_media: WorldMedialType[];
}

export const useHome = create<{
  listTh: listThType[];
  setListTh: (listTh: listThType[]) => void;
}>((set) => ({
  listTh: [],
  setListTh: (listTh) => set({ listTh }),
}));

export function useEcosystem() {
  const { setListTh } = useHome();
  const res = useSWR<EcosystemType>(["/partner/home/list"]);
  const { data } = res;
  useEffect(() => {
    if (data) {
      const newListTh = Object.keys(data).map((key) => {
        const ecosystem = data[key];
        return {
          label: key,
          ico: ecosystem.partnerSymbol,
        };
      });
      setListTh(newListTh);
    }
  }, [data, setListTh]);
  return res;
}
interface ApplicationType {
  Id: number;
  projectName: string;
  action: string;
  icon: string;
  isSoon: number;
}
export function useApplication() {
  return useSWR<ApplicationType[]>(["/application/list"]);
}
