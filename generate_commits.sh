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

