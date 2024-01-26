import { WorldItemType } from "@/hooks/api/useEvent";
import { EcosystemItemData } from "@/hooks/api/useHome";

import { Dialog } from "@/components/Popover/Dialog";
import { Token } from "@/sections/Icon";
import Button from "@/components/Button";

import { openLink } from "@/utils/share";
import { twMerge } from "tailwind-merge";

interface WorldDialogType {
  data: WorldItemType | EcosystemItemData;
  open: boolean;
  onClose: () => void;
}

export default function WorldDialog(props: WorldDialogType) {
  const { open, onClose, data } = props;

  return (
    <Dialog open={open} onClose={onClose}>
      <div className="font-[EXO2]">
        <Token
          icon={data.project_ico}
          className="-mt-7 mb-3"
          iconClass="w-12 rounded-full"
          name={
            <>
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-lg leading-[1.625rem]">
                  {data.project_name}
                </span>
                <span className="text-xs leading-[1.25] text-white/60 font-normal">
                  {data.project_tip}
                </span>
