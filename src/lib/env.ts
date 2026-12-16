/**
 * Variabili d'ambiente pubbliche (vedi .env.example). Sono inserite nel codice al momento del build:
 * dopo averle cambiate su Vercel serve un nuovo deploy. Se una variabile è vuota la relativa
 * funzione (invio email, backup foglio, Pixel, GA4, Ads) semplicemente non viene attivata.
 */
export const env = {
  web3formsKey: (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "").trim(),
  sheetsWebhookUrl: (process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL ?? "").trim(),
  metaPixelId: (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim(),
  ga4Id: (process.env.NEXT_PUBLIC_GA4_ID ?? "").trim(),
  googleAdsId: (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "").trim(),
  googleAdsLeadLabel: (process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "").trim(),
};
