"use client";
import { useEffect, useState } from "react";

import {
  useSearchRewordBind,
  useRewordAddress,
} from "@/hooks/api/useRewordBind";

// import ConnectWallet from "@/sections/wallet";
import EventTab from "./EventTab";
export default function Layout({ children }: { children: React.ReactNode }) {
  const { data } = useSearchRewordBind();
  const { isFirst, setIsFirst } = useRewordAddress();
  const [show, setShow] = useState<boolean>(false);

  useEffect(() => {
    if (data) {
      if (data.wallet) {
        setShow(false);
      } else {
