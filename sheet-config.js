/**
 * sheet-config.js — connects the page to your Google Sheet.
 *
 * 1. Follow /README.md to deploy backend/Code.gs as a web app.
 * 2. Paste the web-app URL (it ends in /exec) into `endpoint`.
 *
 * Leave `endpoint` empty to turn tracking off; the letter works the same.
 */
window.LETTER_TRACKING = Object.freeze({
  endpoint: 'https://script.google.com/macros/s/AKfycbyNiSeuVQmWZOopsx0ryfsXr6mRiSbBB2jWK9bNkdbub0LEuvPRoy-Mn1pzHkVdzaI/exec',

  // How often (ms) the Sheet's "Last seen" is refreshed while the page is open.
  // Page changes are always reported instantly; this only keeps the clock ticking.
  heartbeatMs: 5000,
});
