import { StaticImageData } from "next/image";

import ImgLeve1 from "@/app/(home)/quests/images/leve_1.png";
import ImgLeve2 from "@/app/(home)/quests/images/leve_2.png";
import ImgLeve3 from "@/app/(home)/quests/images/leve_3.png";
import ImgLeve4 from "@/app/(home)/quests/images/leve_4.png";
import ImgLeve5 from "@/app/(home)/quests/images/leve_5.png";

import ImgIcon1 from "@/app/(home)/quests/images/icon1.png";
import ImgIcon2 from "@/app/(home)/quests/images/icon2.png";
import ImgIcon3 from "@/app/(home)/quests/images/icon3.png";
import ImgIcon4 from "@/app/(home)/quests/images/icon4.png";
import ImgIcon5 from "@/app/(home)/quests/images/icon5.png";
import ImgIcon6 from "@/app/(home)/quests/images/icon6.png";
import ImgIcon7 from "@/app/(home)/quests/images/icon7.png";
import ImgIcon8 from "@/app/(home)/quests/images/icon8.png";
import ImgIcon9 from "@/app/(home)/quests/images/icon9.png";

import ImgLeveTip1 from "@/app/(home)/quests/images/lever_tip1.png";
import ImgLeveTip2 from "@/app/(home)/quests/images/lever_tip2.png";
import ImgLeveTip3 from "@/app/(home)/quests/images/lever_tip3.png";
import ImgLeveTip4 from "@/app/(home)/quests/images/lever_tip4.png";
import ImgLeveTip5 from "@/app/(home)/quests/images/lever_tip5.png";

import ImgLeverStar1 from "@/app/(home)/quests/images/lever_star1.svg";
import ImgLeverStar2 from "@/app/(home)/quests/images/lever_star2.svg";
import ImgLeverStar3 from "@/app/(home)/quests/images/lever_star3.svg";
import ImgLeverStar4 from "@/app/(home)/quests/images/lever_star4.svg";
import ImgLeverStar5 from "@/app/(home)/quests/images/lever_star5.svg";
export interface LevelNewType {
  level: number;
  radio: number;
  end: number;
  img: StaticImageData;
  textColor: string;
  tipColor: string;
  tipStar: number;
  tipStaricon: StaticImageData;
  tipInfoIco: StaticImageData;
}

const iconList = [
  {
    img: ImgLeve1,
    textColor: "#FFDA00",
    tipColor: "#F76C1E",
    tipStaricon: ImgLeverStar1,
    tipInfoIco: ImgLeveTip1,
  },
  {
    img: ImgLeve2,
    textColor: "#44FF62",
    tipColor: "#2CBA4F",
    tipStaricon: ImgLeverStar2,
    tipInfoIco: ImgLeveTip2,
  },
  {
    img: ImgLeve3,
    textColor: "#6C9CFF",
    tipColor: "#4D7CDD",
    tipStaricon: ImgLeverStar3,
    tipInfoIco: ImgLeveTip3,
  },
  {
    img: ImgLeve4,
    textColor: "#D072F2",
    tipColor: "#A858E9",
    tipStaricon: ImgLeverStar4,
    tipInfoIco: ImgLeveTip4,
  },
  {
    img: ImgLeve5,
    textColor: "#F4CC66",
    tipColor: "#D09528",
    tipStaricon: ImgLeverStar5,
    tipInfoIco: ImgLeveTip5,
  },
];

export default function getLevel(
  count: number,
  level: number,
  endCount: number
) {
  const radio = Math.ceil((count / endCount) * 100);
  const end = endCount;
  const img = iconList[Math.ceil(level / 5) - 1]?.img;
  const textColor = iconList[Math.ceil(level / 5) - 1]?.textColor;
  const tipColor = iconList[Math.ceil(level / 5) - 1]?.tipColor;
  const tipStar = level % 5 === 0 ? 5 : level % 5;
  const tipStaricon = iconList[Math.ceil(level / 5) - 1]?.tipStaricon;
  const tipInfoIco = iconList[Math.ceil(level / 5) - 1]?.tipInfoIco;

  return {
    level,
    radio,
    end,
    img,
    textColor,
    tipColor,
    tipStar,
    tipStaricon,
    tipInfoIco,
  };
}
export function getInfoData(name: string) {
  const ducks: { [key: string]: StaticImageData } = {
    DemonHunterDuck: ImgIcon1,
    HamsterDuck: ImgIcon2,
    OrcDuck: ImgIcon3,
    LinkDuck: ImgIcon4,
    GTADuck: ImgIcon5,
    KratosDuck: ImgIcon6,
    SpiderDuck: ImgIcon7,
    NotcoinDuck: ImgIcon8,
    MarioDuck: ImgIcon9,
  };
  if (!ducks[name]) {
    return ImgIcon1;
  }
  return ducks[name];
}
