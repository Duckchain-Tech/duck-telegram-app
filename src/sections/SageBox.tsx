import React, { useRef, useEffect } from "react";
import SVGA from "svgaplayerweb";
import { twMerge } from "tailwind-merge";

export default function BoxAnimation({
  isLoading,
}: {
  isLoading: boolean | undefined;
}) {
  const play = () => {
    var player = new SVGA.Player("#demoCanvas");
    var parser = new SVGA.Parser();
    parser.load("/box.svga", function (videoItem) {
      player.loops = 20;
      player.setVideoItem(videoItem);
      player.startAnimation();
      player.clearsAfterStop = true;
    });
  };
  const stop = () => {
