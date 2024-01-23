const TIME_SECOND = 1000;
const TIME_MINUTE = TIME_SECOND * 60;
const TIME_HOUR = TIME_MINUTE * 60;
const TIME_DAY = TIME_HOUR * 24;

export function getTodayUTC() {
  const nowUtc = new Date();

  const tomorrowUtc = new Date(nowUtc);
  tomorrowUtc.setUTCDate(nowUtc.getUTCDate() + 1);
  tomorrowUtc.setUTCHours(0, 0, 0, 0);

  return tomorrowUtc.getTime();
}

function calcCountdown(timestamp: number, range: number) {
  const lave = timestamp % range;
  const value = timestamp - lave;

  return [value / range, lave];
}

export function getCountdown(params: {
  timestamp: number;
  day?: boolean;
  hour?: boolean;
  minute?: boolean;
  second?: boolean;
}) {
  var { timestamp, day, hour, minute, second } = params;
  var d = 0,
    h = 0,
    m = 0,
    s = 0;

  if (day) [d, timestamp] = calcCountdown(timestamp, TIME_DAY);
  if (hour) [h, timestamp] = calcCountdown(timestamp, TIME_HOUR);
  if (minute) [m, timestamp] = calcCountdown(timestamp, TIME_MINUTE);
  if (second) [s, timestamp] = calcCountdown(timestamp, TIME_SECOND);

  return [d, h, m, s];
}

export function formatTimestamp(timestamp: string | number | Date) {
  const now = new Date(timestamp);
  const day = now.getDate();
  const year = now.getFullYear();
  const monthFormatter = new Intl.DateTimeFormat("en", { month: "long" });
  const month = monthFormatter.format(now);
  let hours = now.getHours().toString();
  let minutes = now.getMinutes().toString();
  hours = hours.length === 1 ? `0${hours}` : hours;
  minutes = minutes.length === 1 ? `0${minutes}` : minutes;
  return `${month}  ${day}, ${year}  ${hours}:${minutes}`;
}
export function formatTimestampSimbel(timestamp: string | number | Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "UTC",
  })
    .format(new Date(timestamp))
    .replaceAll("/", "-");
}
