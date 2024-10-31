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
              </div>
            </>
          }
        />
        <div className="flex justify-start gap-1 mb-6 overflow-y-auto container">
          {data.project_media.map((item, index) => {
            return (
              <Token
                key={index}
                icon={item.icon}
                name={item.label}
                className={twMerge(
                  "px-2 h-6 gap-1 event_item rounded-full font-normal text-xs leading-[1.25rem] cursor-pointer",
                  !item.href && "pointer-events-none"
                )}
                iconClass="w-4"
                onClick={() => openLink(item.href)}
              />
            );
          })}
        </div>
        <div className="font-semibold text-sm mb-2">Details</div>
        <p className="text-xs leading-[1.25rem] text-white/60">
          {data.project_detail}
        </p>
        <Button
          colors="secondary"
          className="w-full h-14 flex justify-center items-center text-[#0D0C00] mt-8 mb-4 rounded-2xl"
          onClick={onClose}
        >
          Close
        </Button>
      </div>
    </Dialog>
  );
}
