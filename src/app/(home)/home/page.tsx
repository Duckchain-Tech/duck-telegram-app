"use client";
import { useInfo } from "@/hooks/api/useInfo";
import { useCard } from "@/hooks/api/useCard";

import HomeHeader from "./HomeHeader";
import Exploration from "./Exploration";
import Application from "./Application";
import Ecosystem from "./Ecosystem";

export default function Home() {
  const { data: info } = useInfo();
  const { data: card } = useCard();
  return (
    <div className={"min-h-screen pt-3 pb-28 bg-black font-[EXO2]"}>
      <HomeHeader info={info} card={card} isHome={true} />
      <Exploration />
      <Application />
      <Ecosystem />
    </div>
  );
}
