// import { useCallback } from "react";

// // import { useConnect as useAuthConnect } from "@particle-network/auth-core-modal";

// import { authorization } from "@/utils/request";

// // import useSmartAccount from "./useSmartAccount";

// enum AuthType {
//   email = "email",
//   phone = "phone",
//   facebook = "facebook",
//   google = "google",
//   apple = "apple",
//   twitter = "twitter",
//   discord = "discord",
//   github = "github",
//   twitch = "twitch",
//   microsoft = "microsoft",
//   linkedin = "linkedin",
//   jwt = "jwt",
//   telegram = "telegram",
// }

// export default function useConnect() {
//   // const { connect } = useAuthConnect();
//   // useSmartAccount();

//   return useCallback(async () => {
//     const INIT_DATA =
//       // process.env.NEXT_PUBLIC_ENV === "TEST" ||
//       process.env.NEXT_PUBLIC_ENV === "DEV"
//         ? (process.env.NEXT_PUBLIC_TG_INITDATA ?? "")
//         : authorization.getAuthorization();

//     if (!INIT_DATA) return;

//     await connect({
//       provider: AuthType.telegram,
//       thirdpartyCode: INIT_DATA,
//     });
//   }, [connect]);
// }
