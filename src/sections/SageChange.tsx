import React, { useRef, useEffect } from "react";
import SVGA from "svgaplayerweb";

export default function ChangeAnimation  ({})  {
  const play = () => {
    var player = new SVGA.Player("#demoCanvas");
    var parser = new SVGA.Parser();
    parser.load("/change.svga", function (videoItem) {
      player.loops = 1;
      player.setVideoItem(videoItem);
      player.startAnimation();
      player.clearsAfterStop = true;
    });
  };

  useEffect(() => {
    play();
  }, []);
  return <div className="fixed top-32 z-30" id="demoCanvas"></div>;
};
