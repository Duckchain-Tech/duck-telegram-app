"use client";
import Image from "next/image";
import { useState } from "react";

import { cva } from "cva";
import { twMerge } from "tailwind-merge";

import ImgLoading from "./images/loading.svg";

type ButtonBaseType = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export interface ButtonType extends ButtonBaseType {
  loadingClass?: string;
  disabledLoading?: boolean;
  size?: "large" | "medium" | "small";
  colors?: "primary" | "secondary" | "threeTh";
  onClick?: () => any | Promise<any>;
}

const buttonStyle = cva({
  base: "relative block  whitespace-nowrap font-blod font-[EXO2] text-white select-none active:scale-95",
  variants: {
    size: {
      large: "w-40 py-2.5 rounded-full font-bold",
      medium: "py-2.5 rounded-full  px-10 text-base font-bold mx-auto",
      small: "",
    },
    colors: {
      primary: "bg-black", //hover:shadow-[0_0_20px_#00b428cc]
      secondary: "bg-[#FFDA00]",
      threeTh: "bg-white",
    },
    disabled: {
      false: "",
      true: "bg-[#999999] text-black pointer-events-none",
    },
  },
  defaultVariants: {
    size: "medium",
    colors: "primary",
  },
});

export default function Button(props: ButtonType) {
  const {
    className,
    loadingClass,
    size,
    colors = "primary",
    disabled,
    disabledLoading,
    children,
    onClick,
    style,
    ...other
  } = props;

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleClick = async () => {
    if (onClick) {
      setIsLoading(true);

      try {
        await onClick();
      } finally {
        setIsLoading(false);
      }
    }
  };

  const isDisabled = disabled || isLoading;

  return (
    <button
      className={twMerge(buttonStyle({ size, colors, disabled }), className)}
      disabled={isDisabled}
      onClick={handleClick}
      type="button"
      style={style}
    >
      <span className="pointer-events-none relative z-10">
        {!disabledLoading && isLoading ? (
          <Image className="inline w-5" src={ImgLoading} alt="loading" />
        ) : (
          children
        )}
      </span>
    </button>
  );
}
