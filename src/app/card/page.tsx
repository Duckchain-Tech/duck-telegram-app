"use client";

import { ID } from "@/sections/card/index";
import { useInfo } from "@/hooks/api/useInfo";

export default function Card() {
  const { data: info } = useInfo();

  return (
    <div className="min-h-screen bg-[#2E2E2E] ">
      <ID info={info} />
    </div>
  );
}
