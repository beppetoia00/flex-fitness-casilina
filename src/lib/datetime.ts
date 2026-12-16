const TZ = "Europe/Rome";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export type RomeParts = {
  year: number;
  month: number;
  day: number;
  weekday: number; // 0 = domenica
  hour: number;
  minute: number;
  second: number;
  offset: string; // es. "+01:00"
};

/** Data e ora "di Roma" indipendentemente dal fuso del dispositivo. */
export function romeParts(date: Date = new Date()): RomeParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    timeZoneName: "longOffset",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const tz = get("timeZoneName"); // "GMT+01:00"
  const offset = tz === "GMT" ? "+00:00" : tz.replace("GMT", "");
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: WEEKDAYS.indexOf(get("weekday")),
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    second: Number(get("second")),
    offset,
  };
}

/** ISO 8601 con il fuso di Roma, es. "2026-12-16T18:50:12+01:00" (campo data_ora, §6.1). */
export function romeIsoString(date: Date = new Date()): string {
  const p = romeParts(date);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}${p.offset}`;
}
