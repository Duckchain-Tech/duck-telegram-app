"use client";
import { WorldItemType } from "@/hooks/api/useEvent";

import PrizeItem from "./PrizeItem";

export default function Soon({ data }: { data: WorldItemType[] | undefined }) {
  if (!data || !data.length) return <></>;
  return (
    <div className="flex flex-col gap-3  mx-6">
      {data.map((item, index) => {
        return (
          <PrizeItem data={item} key={index} isSoon={true} index={index % 3} />
        );
      })}
    </div>
  );
}
