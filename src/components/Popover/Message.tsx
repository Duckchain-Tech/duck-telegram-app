"use client";

import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";

import { twMerge } from "tailwind-merge";

import show from "./show";

import ImgSuccess from "./images/success.svg";
import ImgError from "./images/error.svg";
import ImgWarn from "./images/warrn.svg";
import ImgDuck from "./images/duck_icon.svg";
import ImgStar from "@/app/(home)/star/images/star.svg";
import ImgEgg from "@/app/assets/images/egg.svg";
import ImgAIQ from "@/app/assets/images/aiq.png";

interface MessageType {
  open?: boolean;
  status?: "succ" | "warn" | "error" | "tip";
  className: string;
  tips?: React.ReactNode;
  delay?: number;
  onClose?: () => void;
  icoType?: "egg" | "duck" | "star" | "AIQ" | null;
}

export function Message(props: MessageType) {
  const {
    open,
    status,
    onClose,
    delay = 2000,
    tips,
    icoType,
    className,
  } = props;

  const [show, setShow] = useState<boolean>(false);
  const timer = useRef<NodeJS.Timeout>();

  const handleClose = () => {
    setShow(false);
    onClose?.();
  };

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);

    if (open) setShow(open);

