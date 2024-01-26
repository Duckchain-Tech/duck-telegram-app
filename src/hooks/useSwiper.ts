import { useState, useEffect, useRef, RefObject } from "react";

type SwipeDirection = "left" | "right" | null;

interface SwiperData {
  direction: SwipeDirection;
  distance: number; // 滑动距离
}

const useSwipe = (
  ref: RefObject<HTMLElement>,
  threshold: number = 100 // 滑动阈值
): SwiperData => {
  const [swipeData, setSwipeData] = useState<SwiperData>({
    direction: null,
    distance: 0,
  });

  const touchStartX = useRef(0);

  const touchEndX = useRef(0);

  // 触摸开始时初始化位置
  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  // 触摸移动时更新结束位置
  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  // 触摸结束时计算滑动方向和距离，并重置起始位置
  const handleTouchEnd = () => {
    const deltaX = touchEndX.current - touchStartX.current; // 水平滑动距离

    let direction: SwipeDirection = null;
    let distance = 0;

    if (Math.abs(deltaX) > threshold && touchEndX.current > 0) {
      // 如果水平滑动的距离大于阈值
      direction = deltaX > 0 ? "right" : "left"; // 判断滑动方向
      distance = Math.abs(deltaX); // 记录滑动的距离
    }

    // 更新滑动方向和距离
    setSwipeData({ direction, distance });

    // 重置起始位置
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.addEventListener("touchstart", handleTouchStart);
    element.addEventListener("touchmove", handleTouchMove);
    element.addEventListener("touchend", handleTouchEnd);

    return () => {
      element.removeEventListener("touchstart", handleTouchStart);
      element.removeEventListener("touchmove", handleTouchMove);
      element.removeEventListener("touchend", handleTouchEnd);
    };
  }, [ref, threshold]);

  return swipeData;
};

export default useSwipe;
