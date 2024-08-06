"use client";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import { useIReword, useIso, IsoRewordItemType } from "@/hooks/api/useIso";
import { IsoTestCard } from "@/sections/ISOSetion";
import Button from "@/components/Button";

import { formatAddress } from "@/utils/formatAddress";

import Empty from "@/sections/Empty";
import Error from "@/sections/Error";

function IsoRewordSkeleton() {
  return (
    <div>
      <div className="flex justify-start items-center font-bold font-[EXO2Itaic] text-sm gap-2 mb-2">
        ISO:
        <div className="w-20 h-7 bg-white/10 animate-pulse rounded" />
      </div>
      {Array.from({ length: 3 }, (_, index) => {
        return (
          <div className="iso_item p-2" key={index}>
            <div className="flex items-start font-bold font-[EXO2Itaic] text-sm gap-2 mb-2">
              Address:
              <div className="w-20 h-5 bg-white/10 animate-pulse rounded" />
            </div>
            <div className="grid grid-cols-3 items-center gap-2">
              <IsoTestCard
                label="Winning Tickets:"
                value={""}
                className={"text-xs font-bold no-underline"}
              />
              <IsoTestCard
                label="Refunded Tickets"
                value={""}
                className={"text-xs font-bold no-underline"}
              />
              <IsoTestCard
                label="Status"
                value={""}
                className={"text-xs font-bold no-underline"}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
function IsoRewordItem(props: IsoRewordItemType) {
  const router = useRouter();


  return (
    <div>
      <div className="flex justify-start items-center font-bold font-[EXO2Itaic] text-sm gap-2 mb-2">
        ISO:
        <span className="text-[#FFDA00] text-lg">{props.project_name}</span>
      </div>
      {props.list.length && (
        <div className="flex flex-col gap-2">
          {props.list.map((item, index) => {
            return (
              <div className="iso_item p-2" key={index}>
                <div className="flex items-start font-bold font-[EXO2Itaic] text-sm gap-2 mb-2">
                  Address:
                  <span className="text-[#FFDA00] ">
                    {formatAddress({ address: item.address })}
                  </span>
                </div>
                <div className="grid grid-cols-3 items-center gap-2">
                  <IsoTestCard
                    label="Winning Tickets:"
                    value={item.won_tickets ? item.won_tickets : "0"}
                    className={"text-xs font-bold no-underline"}
                  />
                  <IsoTestCard
                    label={
                      props.state === 1 ? "Refunded Tickets" : "Bought Tickets"
                    }
                    value={
                      props.state === 1
                        ? props.refund_policy === 0
                          ? item.total_credited_tickets - item.won_tickets > 0
                            ? item.total_credited_tickets - item.won_tickets
                            : "0"
                          : item.total_credited_tickets
                        : item.total_credited_tickets
                    }
                    className={"text-xs font-bold no-underline"}
                  />
                  <IsoTestCard
                    label="Status"
                    value={
                      <Button
                        className={twMerge(
                          "text-black h-4 flex justify-center items-center w-12 rounded text-xs",
                          props.state !== 1 && "bg-[#52C41A]"
                        )}
                        colors="secondary"
                        disabled={
                          item.is_claim === 1 || item.refund_status === 1
                        }
                        onClick={() =>
                          router.push(`/iso-detail?id=${props.id}`)
                        }
                      >
                        {props.state === 1 ? "Details" : "Ongoing"}
                      </Button>
                    }
                    className={"text-xs font-bold no-underline"}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
export default function IsoReword() {
  const { data, isLoading } = useIReword();
  const { isoReword } = useIso();
  return (
    <div className="min-h-screen bg-[#181818] text-white px-4 py-5 font-[EXO2]">
      <h2 className="text-lg font-bold text-center">ISO Rewards</h2>
      <div className="flex flex-col gap-4">
        {isLoading ? (
          <>
            <IsoRewordSkeleton />
            <IsoRewordSkeleton />
            <IsoRewordSkeleton />
          </>
        ) : !data ? (
          <Error />
        ) : isoReword.length === 0 ? (
          <Empty />
        ) : (
          isoReword.map((item, index) => {
            return <IsoRewordItem {...item} key={index} />;
          })
        )}
      </div>
    </div>
  );
}
