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
    var player = new SVGA.Player("#demoCanvas");
    var parser = new SVGA.Parser();
    parser.load("/box.svga", function (videoItem) {
      player.loops = 1; // 设置循环次数为 1
      player.setVideoItem(videoItem);
      player.startAnimation(); // 开始播放
      player.stopAnimation(); // 立即暂停
      player.clearsAfterStop = false; // 停止后不清除动画
    });
  };
  useEffect(() => {
    isLoading && play();
    !isLoading && stop();
  }, [isLoading]);
  return (
    <div
      className={twMerge("w-[14rem] -mb-[7rem]  z-10")}
      id="demoCanvas"
    ></div>
  );
}
