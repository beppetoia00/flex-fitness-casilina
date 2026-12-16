/**
 * BACKUP DEI CONTATTI SU GOOGLE SHEETS (§6.2 del brief) — codice da incollare nel foglio.
 *
 * 1. Crea un Google Sheet con un foglio chiamato esattamente "Contatti".
 * 2. Nella riga 1 scrivi le intestazioni (una per colonna, da A a O):
 *    Data | Nome | Cognome | Telefono | Email | Obiettivo | Fascia oraria | Messaggio | Marketing | Fonte | Campagna | Annuncio | gclid | fbclid | Pagina
 * 3. Estensioni → Apps Script → incolla questo codice → Salva.
 * 4. Distribuisci → Nuova distribuzione → Tipo "App web" → Esegui come: "Me" → Chi ha accesso: "Chiunque" → Distribuisci.
 * 5. Copia l'URL che finisce con /exec e incollalo nella variabile NEXT_PUBLIC_SHEETS_WEBHOOK_URL (poi rifai il deploy).
 *
 * Nota: il sito invia i valori che iniziano con = + - @ preceduti da un apostrofo, così Sheets li tratta
 * come testo (niente formule eseguite, il "+39" del telefono non sparisce).
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Contatti');
  const d = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(), d.nome, d.cognome, d.telefono, d.email, d.obiettivo,
    d.fascia_oraria, d.messaggio, d.consenso_marketing ? 'SI' : 'NO',
    d.fonte, d.campagna, d.annuncio, d.gclid, d.fbclid, d.pagina
  ]);
  return ContentService.createTextOutput('ok');
}
