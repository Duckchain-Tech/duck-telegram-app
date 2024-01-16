// import React, { createContext, useContext, useEffect, useState } from "react";

// // okxUniversalUi.ts
// import { OKXTonConnectUI, THEME } from "@okxconnect/ui";

// let universalUiInstance: any = null;

// export const okxTonConnectUI = async () => {
//   if (!universalUiInstance) {
//     if (!customElements.get("okxc-root")) {
//       try {
//         universalUiInstance = new OKXTonConnectUI({
//           dappMetaData: {
//             name: "DuckChain",
//             icon: "https://duckchain.io/_next/static/media/favicon.5a1c6871.svg",
//           },
//           actionsConfiguration: {
//             returnStrategy: "tg://resolve",
//             modals: "all",
//             tmaReturnUrl: "back",
//           },
//           language: "en_US",
//           uiPreferences: {
//             theme: THEME.LIGHT,
//           },
//         });
//       } catch (error) {
//         console.error("Failed to initialize OKXTonConnectUI:", error);
//       }
//     } else {
//       console.warn('"okxc-root" has already been defined.');
//     }
//   }
//   return universalUiInstance;
// };

// const UniversalUiContext = createContext<any>(null);

// export const useTonUniversalUi = () => {
//   return useContext(UniversalUiContext);
// };

// export default function OkxTonProvider({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [tonUniversalUi, setTonUniversalUi] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const initializeUi = async () => {
//       const ui = await okxTonConnectUI();
//       setTonUniversalUi(ui);
//       setLoading(false);
//     };

//     initializeUi();
//   }, []);

//   if (loading) {
//     return <>{children}</>;
//   }

//   return (
//     <UniversalUiContext.Provider value={tonUniversalUi}>
//       {children}
//     </UniversalUiContext.Provider>
//   );
// }
