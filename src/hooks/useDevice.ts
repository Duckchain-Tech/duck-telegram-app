import { useEffect } from "react";

import { create } from "zustand";

export const useDeviceStore = create<{
  clientWidth: number | null;
  isMobileDevice: boolean | null;
  setClientWidth: (clientWidth: number | null) => void;
  setIsMobileDevice: (isMobileDevice: boolean | null) => void;
}>((set) => ({
  clientWidth: null,
  isMobileDevice: null,
  setClientWidth: (clientWidth) => set({ clientWidth }),
  setIsMobileDevice: (isMobileDevice) => set({ isMobileDevice }),
}));

export default function useDevice() {
  const { clientWidth, isMobileDevice, setClientWidth, setIsMobileDevice } =
    useDeviceStore();

  useEffect(() => {
    function handleResize() {
      setClientWidth(window.innerWidth);
      setIsMobileDevice(window.matchMedia("(max-width: 768px)").matches);
    }

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return { clientWidth, isMobile: isMobileDevice };
}
