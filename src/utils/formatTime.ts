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

