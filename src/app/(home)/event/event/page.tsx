"use client";
import { useState } from "react";
import Image from "next/image";

import { useEventInfo } from "@/hooks/api/useEvent";

import EventTab from "./EventTab";
import EventHeader from "./EventHeader";
import Eventtest from "./EventTest";
import EventDuck from "./EventEarne";
import EventMain from "./EventMain";

import ImgBg from "../images/event_bg.png";

import ImgMainEnd from "./images/maim_end.png";

export default function Event() {
  const [isMain, setIsMain] = useState<boolean>(true);

  const { data: eventInfo, mutate: updataEvent } = useEventInfo();

