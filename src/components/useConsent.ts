"use client";

import { useSyncExternalStore } from "react";
import { readConsent, subscribeConsent, type ConsentRecord } from "@/lib/consent";

const noopSubscribe = () => () => {};

/**
 * Scelta cookie corrente.
 * `undefined` durante il prerender e l'idratazione (stato non ancora noto), poi `null` o il record.
 */
export function useConsent(): ConsentRecord | null | undefined {
  return useSyncExternalStore(subscribeConsent, readConsent, () => undefined);
}

/** true solo nel browser dopo l'idratazione (senza setState negli effect). */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
