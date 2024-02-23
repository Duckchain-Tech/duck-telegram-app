"use client";
import { useEffect } from "react";
// import useConnect from "@/hooks/useConnect";
// import { useSmartAccountStore } from "@/hooks/useSmartAccount";

import Footer from "@/sections/footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  // const onConnect = useConnect();
  // const smartAddress = useSmartAccountStore((state) => state.smartAddress);
  // useEffect(() => {
  //   if (!smartAddress) {
  //     onConnect();
  //   }
  // }, [smartAddress]);
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
