/** Chiave di sessione: la schermata di caricamento compare solo alla prima pagina aperta nella sessione. */
export const SPLASH_KEY = "flex_splash_seen";

/**
 * Script inline nel <head>: se la schermata è già stata vista in questa sessione la nasconde prima del
 * primo paint; altrimenti segna che sta per essere mostrata. La scomparsa dopo 1,2 s è solo CSS
 * (funziona anche se JavaScript non parte, quindi non può restare bloccata).
 */
export const splashHeadScript = `try{if(sessionStorage.getItem(${JSON.stringify(
  SPLASH_KEY,
)})){document.documentElement.setAttribute("data-splash","off")}else{sessionStorage.setItem(${JSON.stringify(
  SPLASH_KEY,
)},"1")}}catch(e){}`;
