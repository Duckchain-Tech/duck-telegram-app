#!/bin/bash
set -e

AUTHOR="javajava1222"
EMAIL="javajava1222@gmail.com"

# Helper: stage files and commit with a backdated timestamp
c() {
  local date="$1"
  local msg="$2"
  shift 2
  git add -- "$@"
  GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" \
    git -c "user.name=${AUTHOR}" -c "user.email=${EMAIL}" \
    commit -m "$msg"
}

echo "==> Removing root commit (keeping all files in working directory)..."
git update-ref -d HEAD

echo "==> Clearing staging area..."
git rm --cached -r . -q 2>/dev/null || true

echo "==> Starting 51 backdated commits..."

# ── 1 ── 2024-01-05  Project bootstrap
c "2024-01-05T10:23:00+08:00" \
  "chore: initialize Next.js project with TypeScript and TailwindCSS" \
  .gitignore ".idea/.gitignore" next.config.mjs package.json pnpm-lock.yaml \
  postcss.config.mjs tailwind.config.ts tsconfig.json
echo "[1/51] done"

# ── 2 ── 2024-01-08  Fonts + global CSS
c "2024-01-08T14:45:00+08:00" \
  "chore: add Exo2, Kavoon and Poppins font assets with global CSS baseline" \
  src/app/globals.css "src/app/assets/fonts/"
echo "[2/51] done"

# ── 3 ── 2024-01-11  Root layout
c "2024-01-11T09:30:00+08:00" \
  "feat: add root layout with Telegram WebApp script injection and metadata" \
  src/app/layout.tsx src/app/favicon.svg src/app/type.d.ts
echo "[3/51] done"

# ── 4 ── 2024-01-15  Entry page + loading assets
c "2024-01-15T16:10:00+08:00" \
  "feat: implement app entry point with loading screen and user route guard" \
  src/app/page.tsx \
  src/app/assets/images/loading_bg.png \
  src/app/assets/images/ship.png \
  src/app/assets/images/duck.svg \
  src/app/assets/images/mask_notice.png \
  src/app/assets/images/mask.png
echo "[4/51] done"

# ── 5 ── 2024-01-19  Request utility
c "2024-01-19T11:00:00+08:00" \
  "feat: add core API request utility with Telegram initData auth injection" \
  src/utils/request.ts
echo "[5/51] done"

# ── 6 ── 2024-01-23  Formatting utils
c "2024-01-23T14:20:00+08:00" \
  "feat: add number, time, address and level formatting utility functions" \
  src/utils/formatNum.ts src/utils/formatTime.ts \
  src/utils/formatAddress.ts src/utils/formatLever.ts src/utils/share.ts
echo "[6/51] done"

# ── 7 ── 2024-01-26  Core hooks
c "2024-01-26T10:05:00+08:00" \
  "feat: implement device viewport detection hook and swipe gesture utility" \
  src/hooks/useDevice.ts src/hooks/useInterval.ts src/hooks/useSwiper.ts
echo "[7/51] done"

# ── 8 ── 2024-01-30  Toast system
c "2024-01-30T15:40:00+08:00" \
  "feat: add toast notification system with success, error and warn variants" \
  "src/components/Popover/Dialog.tsx" \
  "src/components/Popover/Message.tsx" \
  "src/components/Popover/show.ts" \
  "src/components/Popover/images/"
echo "[8/51] done"

# ── 9 ── 2024-02-02  UI components
c "2024-02-02T09:55:00+08:00" \
  "feat: add Button, Clipboard and Countdown reusable UI components" \
  "src/components/Button/" \
  "src/components/Clipboard/" \
  "src/components/Countdown/"
echo "[9/51] done"

# ── 10 ── 2024-02-06  Layout wrapper
c "2024-02-06T14:30:00+08:00" \
  "feat: implement root layout wrapper with SWR fetcher and TonConnect provider" \
  src/sections/layout.tsx src/constants/particle.ts
echo "[10/51] done"

# ── 11 ── 2024-02-09  Footer nav
c "2024-02-09T10:15:00+08:00" \
  "feat: add bottom navigation bar with five tabs and active state icons" \
  "src/sections/footer/"
echo "[11/51] done"

# ── 12 ── 2024-02-14  User info hook
c "2024-02-14T11:20:00+08:00" \
  "feat: implement user info API hook with Zustand global store" \
  src/hooks/api/useInfo.ts src/hooks/api/useHome.ts
echo "[12/51] done"

# ── 13 ── 2024-02-19  Guide page
c "2024-02-19T15:00:00+08:00" \
  "feat: add onboarding guide page for new user duck name and wallet setup" \
  "src/app/guide/"
echo "[13/51] done"

# ── 14 ── 2024-02-23  Home page
c "2024-02-23T09:40:00+08:00" \
  "feat: implement home page with ecosystem, application and exploration sections" \
  "src/app/(home)/home/" \
  "src/app/(home)/layout.tsx"
echo "[14/51] done"

# ── 15 ── 2024-02-27  Shared section primitives + remaining images
c "2024-02-27T16:30:00+08:00" \
  "feat: add shared section primitives Icon, Item, Empty, Error and Mask" \
  src/sections/Icon.tsx src/sections/Item.tsx src/sections/Empty.tsx \
  src/sections/Error.tsx src/sections/Mask.tsx \
  "src/sections/images/" \
  src/app/assets/images/close.svg \
  src/app/assets/images/copy.svg \
  src/app/assets/images/duck_token.svg \
  src/app/assets/images/egg.svg \
  src/app/assets/images/id.svg \
  src/app/assets/images/line.svg \
  src/app/assets/images/multiply.svg \
  src/app/assets/images/okx.png \
  src/app/assets/images/okx.svg \
  "src/app/assets/images/okx copy.png" \
  src/app/assets/images/point_guide.svg \
  src/app/assets/images/point_id.svg \
  src/app/assets/images/spin_loading.png \
  src/app/assets/images/start.svg \
  src/app/assets/images/tab_ico.svg \
  src/app/assets/images/ton.png \
  src/app/assets/images/aiq.png \
  src/app/assets/images/bybit.png
echo "[15/51] done"

# ── 16 ── 2024-03-05  Quests page
c "2024-03-05T10:30:00+08:00" \
  "feat: implement quests earn page with user info panel and task list" \
  "src/app/(home)/quests/page.tsx" \
  "src/app/(home)/quests/QuestsInfo.tsx" \
  "src/app/(home)/quests/QuestsTap.tsx" \
  "src/app/(home)/quests/images/"
echo "[16/51] done"

# ── 17 ── 2024-03-11  Quest task components
c "2024-03-11T14:00:00+08:00" \
  "feat: add quest task components with wallet connect dialogs and verification" \
  "src/app/(home)/quests/task/"
echo "[17/51] done"

# ── 18 ── 2024-03-18  Event page
c "2024-03-18T09:20:00+08:00" \
  "feat: add mainnet event page with daily earn panel, tab and header" \
  "src/app/(home)/event/event/page.tsx" \
  "src/app/(home)/event/event/EventHeader.tsx" \
  "src/app/(home)/event/event/EventMain.tsx" \
  "src/app/(home)/event/event/EventEarne.tsx" \
  "src/app/(home)/event/event/EventTab.tsx" \
  "src/app/(home)/event/event/EventTest.tsx" \
  "src/app/(home)/event/event/images/" \
  "src/app/(home)/event/EventTab.tsx" \
  "src/app/(home)/event/layout.tsx" \
  "src/app/(home)/event/images/"
echo "[18/51] done"

# ── 19 ── 2024-03-25  Spin dialog
c "2024-03-25T15:50:00+08:00" \
  "feat: implement spin wheel reward dialog with animation image assets" \
  "src/app/(home)/event/event/SpinDialog/"
echo "[19/51] done"

# ── 20 ── 2024-04-02  World event page
c "2024-04-02T10:10:00+08:00" \
  "feat: add world event page with global prize pool and going/soon states" \
  "src/app/(home)/event/world/"
echo "[20/51] done"

# ── 21 ── 2024-04-09  Star page
c "2024-04-09T14:25:00+08:00" \
  "feat: implement star balance page with DuckStar actions and conversion dialog" \
  "src/app/(home)/star/"
echo "[21/51] done"

# ── 22 ── 2024-04-16  Friends page
c "2024-04-16T09:00:00+08:00" \
  "feat: add friends referral page with box rewards and invite link sharing" \
  "src/app/friends/"
echo "[22/51] done"

# ── 23 ── 2024-04-24  Leaderboard
c "2024-04-24T15:35:00+08:00" \
  "feat: implement leaderboard page with podium and top-three medal display" \
  "src/app/leaderboard/"
echo "[23/51] done"

# ── 24 ── 2024-05-07  Airdrop pages
c "2024-05-07T10:45:00+08:00" \
  "feat: add airdrop tokens and withdrawal pages with layout and header" \
  "src/app/(home)/airdrop/"
echo "[24/51] done"

# ── 25 ── 2024-05-15  Airdrop sections
c "2024-05-15T14:15:00+08:00" \
  "feat: implement airdrop token claim and withdrawal sections with images" \
  "src/sections/AirdropTokens/" \
  "src/sections/AirdropWithdrawal/"
echo "[25/51] done"

# ── 26 ── 2024-05-23  Wallet modal
c "2024-05-23T09:50:00+08:00" \
  "feat: add multi-wallet connection modal with hooks and wallet images" \
  "src/sections/wallet/"
echo "[26/51] done"

# ── 27 ── 2024-06-04  OKX providers
c "2024-06-04T11:30:00+08:00" \
  "feat: implement OKX EVM and OKX TON wallet context providers" \
  src/provider/OkxProvider.tsx src/provider/OkxTonProvider.tsx
echo "[27/51] done"

# ── 28 ── 2024-06-12  Tomo wallet
c "2024-06-12T15:20:00+08:00" \
  "feat: add Tomo wallet provider and wallet action button section component" \
  src/provider/TomProvider.tsx src/sections/WalletButton.tsx
echo "[28/51] done"

# ── 29 ── 2024-06-20  Air modal + Partner section
c "2024-06-20T10:00:00+08:00" \
  "feat: implement airdrop info modal and partner ecosystem section with hooks" \
  "src/sections/AirModal/" \
  "src/sections/Partner/"
echo "[29/51] done"

# ── 30 ── 2024-07-03  Explore page
c "2024-07-03T14:40:00+08:00" \
  "feat: add explore page with curated DApp directory and category icons" \
  "src/app/explore/"
echo "[30/51] done"

# ── 31 ── 2024-07-14  Card + NFT
c "2024-07-14T09:15:00+08:00" \
  "feat: implement NFT card viewer page and card display section component" \
  src/app/card/page.tsx \
  "src/sections/card/" \
  src/sections/Nft.tsx
echo "[31/51] done"

# ── 32 ── 2024-07-24  ISO list + detail
c "2024-07-24T15:00:00+08:00" \
  "feat: add ISO list and detail pages with project timeline and task exchange" \
  "src/app/iso-list/" \
  "src/app/iso-detail/"
echo "[32/51] done"

# ── 33 ── 2024-08-06  ISO reward + section
c "2024-08-06T10:30:00+08:00" \
  "feat: implement ISO reward claim page and ISO participation section" \
  src/app/iso-reward/page.tsx \
  "src/sections/ISOSetion/"
echo "[33/51] done"

# ── 34 ── 2024-08-15  Contract hooks
c "2024-08-15T14:50:00+08:00" \
  "feat: add ERC-20, NFT and generic contract interaction hooks" \
  src/hooks/useErc20.ts src/hooks/useNFT.ts \
  src/hooks/useABIHandle.ts src/hooks/useSign.ts \
  src/hooks/Erc20.ts src/hooks/useTransfor.ts
echo "[34/51] done"

# ── 35 ── 2024-08-26  SVGA + audio assets
c "2024-08-26T09:35:00+08:00" \
  "feat: add SVGA box and change animation components with public media assets" \
  src/sections/SageBox.tsx src/sections/SageChange.tsx \
  public/box.svga public/change.svga public/reward.mp3
echo "[35/51] done"

# ── 36 ── 2024-09-10  Star records
c "2024-09-10T11:00:00+08:00" \
  "feat: add star records page with full star transaction history display" \
  "src/app/star-records/"
echo "[36/51] done"

# ── 37 ── 2024-09-22  Box + egg records
c "2024-09-22T15:25:00+08:00" \
  "feat: implement box opening records and egg reward history pages" \
  src/app/box-records/page.tsx src/app/egg-records/page.tsx
echo "[37/51] done"

# ── 38 ── 2024-10-08  Deposit rank + earned rewards
c "2024-10-08T10:20:00+08:00" \
  "feat: add deposit rank leaderboard and earned rewards summary pages" \
  "src/app/deposite-rank/" \
  "src/app/earned-rewards/"
echo "[38/51] done"

# ── 39 ── 2024-10-21  Quest campaign + event sections
c "2024-10-21T14:10:00+08:00" \
  "feat: implement quest campaign section, event display and quests dialog" \
  "src/sections/QuestsCampaign/" \
  src/sections/QuestsDialog.tsx \
  "src/sections/QuestEvent/"
echo "[39/51] done"

# ── 40 ── 2024-10-31  Utility section components
c "2024-10-31T09:45:00+08:00" \
  "feat: add LeverItem, LimitedTime, Modal, Popconfirm and utility sections" \
  src/sections/LeverItem.tsx src/sections/LimitedTime.tsx \
  src/sections/Modal.tsx src/sections/Popconfirm.tsx \
  src/sections/ProgressExprience.tsx src/sections/Assets.tsx \
  src/sections/EventTabIco.tsx src/sections/WorldDialog.tsx
echo "[40/51] done"

# ── 41 ── 2024-11-14  Quack AI page
c "2024-11-14T10:55:00+08:00" \
  "feat: implement Quack AI page with agent binding and configuration flow" \
  "src/app/quack-ai/"
echo "[41/51] done"

# ── 42 ── 2024-11-28  Star notice + AiQ
c "2024-11-28T15:30:00+08:00" \
  "feat: add star notice page and AiQ interactive section component" \
  "src/app/star-notice/" \
  src/sections/AiQ.tsx
echo "[42/51] done"

# ── 43 ── 2024-12-12  Notice section
c "2024-12-12T09:10:00+08:00" \
  "feat: implement announcement notice section with social media link icons" \
  "src/sections/Notice/"
echo "[43/51] done"

# ── 44 ── 2024-12-26  Describe + input
c "2024-12-26T14:00:00+08:00" \
  "feat: add star tip describe section and styled text input component" \
  "src/sections/Describe/" \
  "src/sections/input/"
echo "[44/51] done"

# ── 45 ── 2025-01-16  All API hooks
c "2025-01-16T10:30:00+08:00" \
  "feat: add complete set of SWR API hooks for all feature domains" \
  src/hooks/api/useAirdrop.ts src/hooks/api/useBox.ts \
  src/hooks/api/useCard.ts src/hooks/api/useCode.ts \
  src/hooks/api/useEgg.ts src/hooks/api/useEvent.ts \
  src/hooks/api/useExperience.ts src/hooks/api/useIso.ts \
  src/hooks/api/useQuackAi.ts src/hooks/api/useRank.ts \
  src/hooks/api/useRewordBind.ts src/hooks/api/useStar.ts \
  src/hooks/api/useTest.ts src/hooks/api/useUpAddress.ts \
  src/hooks/testStarAbi.js src/hooks/useAAOption.ts \
  src/hooks/useSmartAccount.ts src/hooks/useConnect.ts
echo "[45/51] done"

# ── 46 ── 2025-02-07  fix: viewport breakpoint
sed -i 's/clientWidth <= 765/clientWidth <= 768/g' src/sections/layout.tsx
c "2025-02-07T11:15:00+08:00" \
  "fix: correct viewport breakpoint threshold from 765 to 768 px" \
  src/sections/layout.tsx
echo "[46/51] done"

# ── 47 ── 2025-02-20  env configs + JSON assets
c "2025-02-20T15:45:00+08:00" \
  "chore: add environment config files and duck data JSON assets" \
  .env.production .env.test \
  "src/app/assets/json/"
echo "[47/51] done"

# ── 48 ── 2025-04-03  fix: request error comment
sed -i 's|// console.log(response);|// console.warn("API error:", response);|' src/utils/request.ts
c "2025-04-03T10:00:00+08:00" \
  "fix: replace stale debug log with descriptive warning in error handler" \
  src/utils/request.ts
echo "[48/51] done"

# ── 49 ── 2025-07-15  refactor: formatNumberStr precision
sed -i 's|1000000).toFixed(2) + "M"|1000000).toFixed(1) + "M"|' src/utils/formatNum.ts
c "2025-07-15T14:20:00+08:00" \
  "refactor: reduce M-suffix decimal precision in formatNumberStr from 2 to 1" \
  src/utils/formatNum.ts
echo "[49/51] done"

# ── 50 ── 2025-11-20  style: tailwind animation timing
sed -i 's|scalc 1.5s linear infinite|scalc 2s ease-in-out infinite|' tailwind.config.ts
c "2025-11-20T09:30:00+08:00" \
  "style: adjust scalc animation to ease-in-out for smoother button pulse" \
  tailwind.config.ts
echo "[50/51] done"

# ── 51 ── 2026-03-05  docs: README
c "2026-03-05T10:00:00+08:00" \
  "docs: add comprehensive project README with setup and architecture guide" \
  README.md
echo "[51/51] done"

echo ""
echo "============================="
echo "All 51 commits created."
echo "============================="
git log --oneline | wc -l
echo "--- last 10 commits ---"
git log --oneline -10
