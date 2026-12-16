"use client";

import { useSyncExternalStore } from "react";
import { locationSection, openingHours } from "@/content";
import { getOpenStatus } from "@/lib/hours";

function subscribeClock(callback: () => void) {
  const id = window.setInterval(callback, 30_000);
  return () => window.clearInterval(id);
}

/** Stato "riga:aperto" calcolato sul fuso Europe/Rome (stringa stabile per useSyncExternalStore). */
function snapshot(): string {
  const s = getOpenStatus();
  return `${s.rowIndex}:${s.open === null ? "festivo" : s.open ? "aperto" : "chiuso"}`;
}

/** §4.9 Tabella orari: il giorno corrente evidenziato in rosso con "Aperto ora" / "Chiuso ora". */
export function OpeningHours() {
  const status = useSyncExternalStore(subscribeClock, snapshot, () => null);
  const [rowStr, state] = status ? status.split(":") : ["-1", ""];
  const todayRow = Number(rowStr);
  const h = locationSection.hours;

  return (
    <div>
      <table className="w-full border-separate border-spacing-y-1.5 text-left">
        <caption className="mb-1 text-left font-title text-2xl text-white">{h.caption}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">{h.dayHeader}</th>
            <th scope="col">{h.timeHeader}</th>
          </tr>
        </thead>
        <tbody>
          {openingHours.map((row, i) => {
            const isToday = i === todayRow;
            return (
              <tr
                key={row.label}
                className={isToday ? "bg-flex-red/15 outline outline-2 -outline-offset-2 outline-flex-red" : "bg-white/[0.03]"}
              >
                <th scope="row" className="rounded-l-md px-4 py-3 font-semibold text-white">
                  {row.label}
                  {isToday && state !== "festivo" ? (
                    <span
                      className={`ml-2 inline-block rounded px-2 py-0.5 align-middle text-xs font-bold uppercase tracking-wide ${
                        state === "aperto" ? "bg-flex-red text-white" : "bg-white text-flex-black"
                      }`}
                    >
                      {state === "aperto" ? h.openNow : h.closedNow}
                    </span>
                  ) : null}
                </th>
                <td className="rounded-r-md px-4 py-3 text-right font-semibold tabular-nums text-white">
                  {row.opens} – {row.closes}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-2 text-sm text-flex-grey">{h.holidaysNote}</p>
    </div>
  );
}
