import { memo } from "react";

import useCountdown from "./hooks";
import { twMerge } from "tailwind-merge";

function Countdown(props: {
  timestamp: number;
  splitClassName?: string;
  day?: boolean;
  hour?: boolean;
  minute?: boolean;
  second?: boolean;
  className?: string;
}) {
  const {
    timestamp,
    day = true,
    hour = true,
    minute = true,
    second = true,
    className,
    splitClassName,
  } = props;
  const { days, hours, minutes, seconds } = useCountdown({
    timestamp,
    day: true,
    hour: true,
    minute: true,
    second: true,
  });

  const text = [];

  if (day) text.push([days + "D"]);
  if (hour) text.push([hours + "H"]);
  if (minute) text.push([minutes + "M"]);
  if (second) text.push([seconds + "S"]);

  return (
    <div
      className={"text-base font-extrabold  flex justify-center items-center"}
    >
      {text.map((item, index) => {
        return (
          <div key={index} className="flex justify-center items-center">
            <div
              className={twMerge(
                "w-[3.125rem] h-10 font-[EXO2Itaic] countdown flex justify-center items-center rounded-lg",
                className
              )}
            >
              {item}
            </div>
            {index !== text.length - 1 && (
              <span className={twMerge("mx-2", splitClassName)}>:</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default memo(Countdown);
