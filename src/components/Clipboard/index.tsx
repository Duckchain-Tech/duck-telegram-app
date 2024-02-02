import { useEffect } from "react";

import useClipboard from "./hooks";
import { showSucc } from "../Popover/Message";
export default function Clipboard(props: {
  className?: string;
  text?: string;
  children: React.ReactNode;
  tip?: string;
}) {
  const { className, text, children, tip } = props;
  const { copied, clipboard } = useClipboard();

  useEffect(() => {
    if (copied) {
      if (tip) {
        showSucc(tip);
      } else {
        showSucc("Link copied to clipboard");
      }
    }
  }, [copied]);

  return (
    <div className={className} onClick={() => text && clipboard(text)}>
      {children}
    </div>
  );
}
