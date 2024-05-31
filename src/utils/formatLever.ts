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

