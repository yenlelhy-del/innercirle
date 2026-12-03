// Google Apps Script nhận đăng ký Inner Circle -> Google Sheet "FinPeace Inner Circle – Đăng ký"
// Triển khai: Deploy > New deployment > Web app; Execute as: Me; Who has access: Anyone.
var SHEET_ID = '1LW1aq57eWXq_7b8kVlsZNrKpabWZzopYHm0v9y2CAD0';
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return ContentService.createTextOutput('ok'); // chặn spam bot
  var sh = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  sh.appendRow([new Date(), p.name || '', "'" + (p.phone || ''), p.email || '', p.criteria || '',
    p.tier || '', p.time || '', p.referrer || '', p.consent || '', p.source || '', 'Mới']);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
