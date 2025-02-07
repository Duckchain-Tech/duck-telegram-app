"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { SWRConfig } from "swr";

// import { useMiniApp, useViewport, useSwipeBehavior, useClosingBehavior, useMainButton } from "@telegram-apps/sdk-react";
import { TonConnectUIProvider } from "@tonconnect/ui-react";
// import { AuthCoreContextProvider } from "@particle-network/auth-core-modal";
// import { Duckchain } from "@particle-network/chains";

// import PARTICLE from "@/constants/particle";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc);
dayjs.extend(timezone);

import useDevice from "@/hooks/useDevice";
import request, { OptionsType, authorization } from "@/utils/request";

import dynamic from "next/dynamic";
// const TomDynmic = dynamic(() => import("@/provider/TomProvider"), {
//   ssr: false,
// });

// import OkxProvider from "@/provider/OkxProvider";
// import OkxTonProvider from "@/provider/OkxTonProvider";
import { twMerge } from "tailwind-merge";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { clientWidth } = useDevice();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (typeof Telegram === "undefined") return;
    if (
      [
        "/friends",
        "/card",
        "/explore",
        "/deposite-rank",
        "/earned-rewards",
        "/star-records",
        "/box-records",
        "/leaderboard",
        "/world",
        "/egg-records",
        "/iso-detail",
        "/iso-list",
        "/iso-reward",
        "/quack-ai",
      ].includes(pathname)
    ) {
      Telegram.WebApp.BackButton.show();
    } else {
      Telegram.WebApp.BackButton.hide();
    }
  }, [pathname]);
  useEffect(() => {
    if (typeof Telegram === "undefined") return;
    Telegram.WebApp.ready();
    Telegram.WebApp.expand();
    Telegram.WebApp.setBackgroundColor("#0D0C00");
    Telegram.WebApp.enableClosingConfirmation();
    Telegram.WebApp.disableVerticalSwipes();

    Telegram.WebApp.onEvent("backButtonClicked", () => {
      router.back();
    });

    authorization.setAuthorization(Telegram.WebApp.initData);
  }, [typeof Telegram]);

  useEffect(() => {
    if (typeof window !== "undefined" && clientWidth) {
      window.document.documentElement.style.fontSize =
        ((clientWidth <= 768 ? clientWidth : 480) / 375) * 16 + "px";
    }
  }, [clientWidth]);

  return (
    <SWRConfig
      value={{
        fetcher: (args: [string, OptionsType, any[]]) => {
          const [url, options, deps] = args;

          if (!deps || deps.every(Boolean)) {
            return request(url, options);
          }

          return false;
        },
        revalidateOnFocus: false,
      }}
    >
      <TonConnectUIProvider manifestUrl="https://duckchain.io/tonconnect-manifest.json">
        {/* <AuthCoreContextProvider
          options={{
            ...PARTICLE,
            themeType: "dark",
            // Define UI elements for the smart account
            erc4337: {
              name: "SIMPLE",
              version: "2.0.0",
            },
            wallet: {
              // visible: false,
              themeType: "light",
              customStyle: {
                // Locks the chain selector to IoTeX mainnet and testnet
                supportChains: [Duckchain],
                dark: {
                  colorAccent: "#7DD5F9",
                  colorPrimary: "#21213a",
                  colorOnPrimary: "#171728",
                  primaryButtonBackgroundColors: ["#5ED7FF", "#E89DE7"],
                  primaryIconButtonBackgroundColors: ["#5ED7FF", "#E89DE7"],
                  primaryIconTextColor: "#FFFFFF",
                  primaryButtonTextColor: "#0A1161",
                  cancelButtonBackgroundColor: "#666666",
                  backgroundColors: [
                    "#14152e",
                    [
                      ["#e6b1f766", "#e6b1f700"],
                      ["#7dd5f94d", "#7dd5f900"],
                    ],
                  ],
                  messageColors: ["#7DD5F9", "#ed5d51"],
                  borderGlowColors: ["#7bd5f940", "#323233"],
                  modalMaskBackgroundColor: "#141430b3",
                },
              },
            },
          }}
        >
          <OkxProvider>
            <OkxTonProvider>
              <TomDynmic> */}
        {/* <TomDynmic> */}
          <div
            className={twMerge(
              clientWidth &&
                clientWidth > 765 &&
                "bg-gradient-to-b from-[#F7FFC8] to-[#FFCB41] from-[40%] overflow-y-auto"
            )}
          >
            <div
              className={twMerge(
                clientWidth && clientWidth > 765 && "mx-auto max-w-[480px]"
              )}
            >
              {children}
            </div>
          </div>
        {/* </TomDynmic> */}
        {/* </TomDynmic>
            </OkxTonProvider>
          </OkxProvider>
        </AuthCoreContextProvider> */}
      </TonConnectUIProvider>
    </SWRConfig>
  );
}
