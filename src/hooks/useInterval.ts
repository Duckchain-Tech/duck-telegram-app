import { useEffect } from "react";

export default function useInterval(run: () => void, delay: number | null) {
  useEffect(() => {
    let id: undefined | NodeJS.Timeout = undefined;

    if (delay !== null) {
      id = setInterval(run, delay);
    } else {
      console.log("time out");
      clearInterval(id);
    }

    return () => clearInterval(id);
  }, [delay]);
}
