/**
 * Flex Fitness Casilina — ricezione contatti dal sito
 * flex-fitness-casilina.vercel.app (landing + pagina /qr del volantino).
 *
 * Ogni invio:
 *  1) viene salvato come riga nel foglio "Contatti";
 *  2) viene inviato via email a flexfitnesscasilina@gmail.com.
 *
 * Risponde in JSON {"ok": true} oppure {"ok": false, "error": "..."}.
 */

var DESTINATARIO = 'flexfitnesscasilina@gmail.com';
var NOME_FOGLIO = 'Contatti';
var ID_FOGLIO = '1VicvQw1guiiHAOwd3gTO3Sah9dZhi1vJdfMgqck01qA';
var COLONNE = [
  ['data', 'Data e ora'],
  ['fonte', 'Fonte'],
  ['nome', 'Nome'],
  ['cognome', 'Cognome'],
  ['telefono', 'Telefono'],
  ['email', 'Email'],
  ['obiettivo', 'Obiettivo'],
  ['fascia_oraria', 'Fascia oraria'],
  ['messaggio', 'Messaggio'],
  ['gia_iscritto', 'Già iscritto'],
  ['codice_regalo', 'Codice regalo'],
  ['consenso_marketing', 'Consenso marketing'],
  ['campagna', 'Campagna'],
  ['utm_source', 'utm_source'],
  ['utm_campaign', 'utm_campaign'],
  ['utm_content', 'utm_content'],
  ['gclid', 'gclid'],
  ['fbclid', 'fbclid'],
  ['pagina', 'Pagina']
];

function doGet() {
  return json_({ ok: true, servizio: 'contatti-flex-fitness' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = parse_(e);

    // Honeypot anti-spam: se compilato, rispondiamo ok ma non salviamo nulla.
    if (d.botcheck) return json_({ ok: true });

    if (!str_(d.nome) || !str_(d.telefono)) {
      return json_({ ok: false, error: 'dati_mancanti' });
    }

    d.data = Utilities.formatDate(new Date(), 'Europe/Rome', 'dd/MM/yyyy HH:mm:ss');
    if (d.consenso_marketing === true || d.consenso_marketing === 'true') d.consenso_marketing = 'SI';
    else if (d.consenso_marketing === false || d.consenso_marketing === 'false' || !d.consenso_marketing) d.consenso_marketing = 'NO';

    salva_(d);
    inviaEmail_(d);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function parse_(e) {
  var d = {};
  if (e && e.postData && e.postData.contents) {
    try { d = JSON.parse(e.postData.contents); } catch (x) { d = {}; }
  }
  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function (k) { if (d[k] === undefined) d[k] = e.parameter[k]; });
  }
  return d;
}

function foglio_() {
  var ss = SpreadsheetApp.openById(ID_FOGLIO);
  var sh = ss.getSheetByName(NOME_FOGLIO);
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName(NOME_FOGLIO);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(COLONNE.map(function (c) { return c[1]; }));
    sh.getRange(1, 1, 1, COLONNE.length).setFontWeight('bold').setBackground('#1D1D1B').setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
  }
  return sh;
}

function salva_(d) {
  var sh = foglio_();
  sh.appendRow(COLONNE.map(function (c) {
    var v = d[c[0]];
    v = v === undefined || v === null ? '' : String(v);
    // Evita che un valore che inizia con = + - @ venga letto come formula.
    if (/^[=+\-@]/.test(v) && c[0] !== 'telefono') v = "'" + v;
    if (c[0] === 'telefono') v = "'" + v;
    return v;
  }));
}

function inviaEmail_(d) {
  var daQr = d.fonte === 'volantino-qr';
  var nomeCompleto = (str_(d.nome) + ' ' + str_(d.cognome)).trim();
  var subject = daQr
    ? '🎁 Volantino QR — ' + nomeCompleto + (d.codice_regalo ? ' — ' + d.codice_regalo : '')
    : '🔥 Nuovo contatto Flex Start — ' + nomeCompleto;

  var tel = str_(d.telefono).replace(/[^\d+]/g, '');
  var telWa = tel.replace(/^\+/, '');
  if (telWa.indexOf('39') !== 0) telWa = '39' + telWa;
  var waLink = 'https://wa.me/' + telWa;

  var righe = COLONNE.filter(function (c) {
    return c[0] !== 'data' && d[c[0]] !== undefined && d[c[0]] !== '';
  }).map(function (c) {
    return '<tr><td style="padding:6px 12px;color:#666;white-space:nowrap">' + esc_(c[1]) +
      '</td><td style="padding:6px 12px;font-weight:600">' + esc_(String(d[c[0]])) + '</td></tr>';
  }).join('');

  var html =
    '<div style="font-family:Arial,sans-serif;max-width:560px">' +
    '<h2 style="margin:0 0 8px;color:#E4151F">' + esc_(subject) + '</h2>' +
    '<p style="margin:0 0 16px;color:#333">Ricevuto il ' + esc_(d.data) + ' dal sito Flex Fitness Casilina.</p>' +
    '<p style="margin:0 0 16px"><a href="' + waLink + '" style="background:#25D366;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none;font-weight:700">Scrivi su WhatsApp a ' + esc_(str_(d.nome)) + '</a> &nbsp; ' +
    '<a href="tel:' + esc_(tel) + '" style="color:#E4151F;font-weight:700">Chiama ' + esc_(str_(d.telefono)) + '</a></p>' +
    '<table style="border-collapse:collapse;border:1px solid #eee">' + righe + '</table>' +
    '</div>';

  var opts = { htmlBody: html, name: 'Sito Flex Fitness Casilina' };
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(str_(d.email))) opts.replyTo = str_(d.email);
  MailApp.sendEmail(DESTINATARIO, subject, 'Nuovo contatto dal sito: ' + nomeCompleto + ' — ' + str_(d.telefono), opts);
}

/** Da eseguire una volta dall'editor: prepara il foglio e autorizza email e foglio. */
function setup() {
  SpreadsheetApp.openById(ID_FOGLIO).rename('Contatti sito Flex Fitness Casilina');
  foglio_();
  console.log('Email rimanenti oggi: ' + MailApp.getRemainingDailyQuota());
}

function str_(v) { return v === undefined || v === null ? '' : String(v).trim(); }
function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
