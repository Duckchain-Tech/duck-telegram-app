// import React, { createContext, useContext, useEffect, useState } from "react";

// // okxUniversalUi.ts
// import { OKXUniversalConnectUI, THEME } from "@okxconnect/ui";

// let universalUiInstance: any = null;

// export const initUniversalUi = async () => {
//   if (!universalUiInstance) {
//     if (!customElements.get("okxc-root")) {
//       try {
//         universalUiInstance = await OKXUniversalConnectUI.init({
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
//         console.error("Failed to initialize OKXUniversalConnectUI:", error);
//       }
//     } else {
//       console.warn('"okxc-root" has already been defined.');
//     }
//   }
//   return universalUiInstance;
// };

// const UniversalUiContext = createContext<any>(null);

// export const useUniversalUi = () => {
//   return useContext(UniversalUiContext);
// };

// export default function OkxProvider({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [universalUi, setUniversalUi] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const initializeUi = async () => {
//       const ui = await initUniversalUi();
//       setUniversalUi(ui);
//       setLoading(false);
//     };

//     initializeUi();
//   }, []);

//   if (loading) {
//     return <>{children}</>;
//   }

//   return (
//     <UniversalUiContext.Provider value={universalUi}>
//       {children}
//     </UniversalUiContext.Provider>
//   );
// }
