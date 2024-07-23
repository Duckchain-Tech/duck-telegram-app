export function openLink(url: string) {
  url.includes("t.me/")
    ? Telegram.WebApp.openTelegramLink(url)
    : Telegram.WebApp.openLink(url);
}
export function botUrl(code?: string) {
  if (!code) return;
  if (process.env.NEXT_PUBLIC_ENV === "DEV") {
    return "https://t.me/fx_test_duck_bot/quack?startapp=" + code;
    // return "https://t.me/DuckChain_bot/quack?startapp=" + code;
    // return "https://t.me/fx_test_duck_bot/quack?startapp=" + code;
  } else {
    return "https://t.me/DuckChain_bot/quack?startapp=" + code;
    // return "https://t.me/fx_test_duck_bot/quack?startapp=" + code;
  }
}

export function shareOnTelegram(inviteCode?: string) {
  if (!inviteCode) return;
  openLink(
    `https://t.me/share/url?url=${botUrl(inviteCode)}&text=` +
      encodeURIComponent(
        `Eggs Season is here! Collect Eggs to boost your airdrop allocation and stand a chance to win TON, USDT, and other exciting rewards! ` +
          "\n" +
          `Use my invite link and deposit Star to get a free spin—don’t miss out!`
      )
  );
}
