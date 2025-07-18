import { useEffect, useRef, useState } from "react";

import useInterval from "@/hooks/useInterval";

import { getCountdown } from "@/utils/formatTime";

import dayjs from "dayjs";

export default function useCountdown(props: {
  timestamp: number;
  day: boolean;
  hour: boolean;
  minute: boolean;
  second: boolean;
}) {
  const { timestamp, ...other } = props;

  const [value, setValue] = useState<number[]>([0, 0, 0, 0]);
  const valueRef = useRef<number[]>([0, 0, 0, 0]);

  const [delay, setDelay] = useState<number | null>(null);

  function update(value: number[]) {
    valueRef.current = value;
    setValue(value);
  }

  function run() {
    const [days, hours, minutes, seconds] = valueRef.current;

    if (seconds > 0) {
      update([days, hours, minutes, seconds - 1]);
    } else if (minutes > 0) {
      update([days, hours, minutes - 1, 59]);
    } else if (hours > 0) {
      update([days, hours - 1, 59, 59]);
    } else if (days > 0) {
      update([days - 1, 23, 59, 59]);
    } else {
      update([0, 0, 0, 0]);
      setDelay(null);
    }
  }

  useInterval(run, delay);

  useEffect(() => {
    if (timestamp) {
      update(
        getCountdown({
          timestamp: timestamp - Date.now(),
          ...other,
        })
      );
      setDelay(1000);
    }
  }, [timestamp]);

  return {
    days: String(value[0]).padStart(2, "0"),
    hours: String(value[1]).padStart(2, "0"),
    minutes: String(value[2]).padStart(2, "0"),
    seconds: String(value[3]).padStart(2, "0"),
  };
}
