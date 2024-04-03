"use client";
import { WorldItemType } from "@/hooks/api/useEvent";

import PrizeItem from "./PrizeItem";

export default function Going({ data }: { data: WorldItemType[] | undefined }) {
  if (!data || !data.length) return <></>;
  return (
    <div className="flex flex-col gap-3  mx-6">
      {data.map((item, index) => {
        return (
          <PrizeItem key={index} data={item} isSoon={false} index={index % 3} />
        );
      })}
    </div>
  );
}
