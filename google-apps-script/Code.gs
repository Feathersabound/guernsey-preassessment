/**
 * Guernsey Nursing Pre-Assessment – Google Apps Script back end.
 * Serves Index.html as a phone-friendly web app and saves each completed
 * assessment to a Google Sheet log plus a PDF in a Google Drive folder.
 * DATA PROTECTION: deploy only from the care home's work Google account, never a personal one.
 */
var SHEET_NAME = 'Guernsey Pre-Assessments';
var FOLDER_NAME = 'Guernsey Nursing Pre-Assessments';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Nursing Pre-Assessment')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

function getFolder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  var folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
  props.setProperty('FOLDER_ID', folder.getId());
  return folder;
}

function getSheet_(rows) {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  var ss = null;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) {} }
  if (!ss) {
    ss = SpreadsheetApp.create(SHEET_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(getFolder_());
    props.setProperty('SHEET_ID', ss.getId());
  }
  var sh = ss.getSheets()[0];
  if (sh.getLastRow() === 0) {
    var head = ['Saved at', 'Red flags', 'Amber flags', 'Flag summary', 'PDF link'];
    rows.forEach(function (r) { head.push(r[0] + ': ' + r[1]); });
    (p.extra || []).forEach(function (r) { head.push(r[0] + ': ' + r[1]); });
    sh.appendRow(head);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#e7f0f0');
  }
  return { ss: ss, sh: sh };
}

/** Called from the web app: google.script.run.saveAssessment(payload) */
function saveAssessment(p) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var folder = getFolder_();
    var pdf = Utilities.newBlob(p.reportHtml, 'text/html', p.fileName + '.html')
      .getAs('application/pdf').setName(p.fileName + '.pdf');
    var file = folder.createFile(pdf);
    var s = getSheet_(p.rows);
    var reds = p.flags.filter(function (f) { return f.lv === 'red'; }).length;
    var ambers = p.flags.length - reds;
    var summary = p.flags.map(function (f) { return f.lv.toUpperCase() + ': ' + f.txt; }).join('\n');
    var row = [new Date(), reds, ambers, summary, file.getUrl()];
    p.rows.forEach(function (r) { row.push(r[2]); });
    // Extra summary columns (scores, key dates, photo consent) sent by newer versions of Index.html
    (p.extra || []).forEach(function (r) { row.push(r[2]); });
    s.sh.appendRow(row);
    return { pdfUrl: file.getUrl(), sheetUrl: s.ss.getUrl() };
  } finally {
    lock.releaseLock();
  }
}
