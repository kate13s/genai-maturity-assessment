/**
 * @OnlyCurrentDoc
 * GenAI maturity assessment: receives submissions from the website
 * and appends one row per submission to the Google Sheet this script
 * is bound to. No IP addresses or other technical data are stored.
 */

var SHEET_NAME = ''; // leave empty to use the first sheet (tab)

var HEADERS = [
  'timestamp', 'company_name', 'role', 'company_size', 'industry', 'industry_other',
  'use_frequency', 'task_1', 'task_2', 'task_3',
  'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11',
  'score_strategy', 'score_people', 'score_governance', 'score_technology', 'score_processes',
  'dk_count', 'form_version'
];

var QUESTIONS = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11'];

var DIMENSIONS = [
  ['B1', 'B2', 'B3'],  // strategy and leadership
  ['B4', 'B5'],        // people and skills
  ['B6', 'B7'],        // governance
  ['B8', 'B9'],        // technology and data
  ['B10', 'B11']       // processes and measurement
];

var FORM_VERSION = 'v2';

// If the first tab still holds answers in the old column layout, new answers
// go to this tab instead, so old and new columns are never mixed.
var FALLBACK_SHEET_NAME = 'responses_v2';

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // Honeypot: real people never see this field. If it is filled, ignore.
    if (data.website && String(data.website).trim() !== '') {
      return respond({ status: 'ignored' });
    }

    // Normalise maturity answers to 0, 1, 2, 3 or "dk"
    var answers = {};
    var dkCount = 0;
    QUESTIONS.forEach(function (q) {
      var v = data[q];
      if (v === 'dk') {
        answers[q] = 'dk';
        dkCount++;
      } else if (v === 0 || v === 1 || v === 2 || v === 3 ||
                 v === '0' || v === '1' || v === '2' || v === '3') {
        answers[q] = Number(v);
      } else {
        throw new Error('Invalid answer for ' + q);
      }
    });

    var scores = DIMENSIONS.map(function (ids) {
      return dimensionScore(ids.map(function (q) { return answers[q]; }));
    });

    var row = [
      new Date(),
      clean(data.company_name),
      clean(data.role),
      clean(data.company_size),
      clean(data.industry),
      clean(data.industry_other),
      clean(data.use_frequency),
      clean(data.task_1),
      clean(data.task_2),
      clean(data.task_3)
    ];
    QUESTIONS.forEach(function (q) { row.push(answers[q]); });
    scores.forEach(function (s) { row.push(s === null ? '' : s); });
    row.push(dkCount);
    row.push(clean(data.form_version) || FORM_VERSION);

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      getTargetSheet().appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return respond({ status: 'ok' });
  } catch (err) {
    return respond({ status: 'error', message: String(err) });
  }
}

// Run this once from the Apps Script editor (select "setupSheet", press Run)
// to create or update the header row right away.
function setupSheet() {
  getTargetSheet();
}

// Returns the tab to write to, with the current header row in place:
// - empty tab: writes the header
// - header row only, but old columns: replaces it with the current header
// - old columns AND answers below them: leaves that tab untouched and
//   uses (or creates) the tab FALLBACK_SHEET_NAME
function getTargetSheet() {
  var sheet = getSheet();
  if (sheet.getLastRow() === 0) {
    writeHeader(sheet);
    return sheet;
  }
  if (headerMatches(sheet)) return sheet;
  if (sheet.getLastRow() === 1) {
    sheet.getRange(1, 1, 1, sheet.getLastColumn()).clearContent();
    writeHeader(sheet);
    return sheet;
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var fallback = ss.getSheetByName(FALLBACK_SHEET_NAME) || ss.insertSheet(FALLBACK_SHEET_NAME);
  if (fallback.getLastRow() === 0) writeHeader(fallback);
  return fallback;
}

function headerMatches(sheet) {
  if (sheet.getLastColumn() !== HEADERS.length) return false;
  var current = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  return HEADERS.every(function (h, i) { return String(current[i]) === h; });
}

function writeHeader(sheet) {
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sheet.setFrozenRows(1);
}

// Simple check that the web app is online (open the URL in a browser)
function doGet() {
  return respond({ status: 'online' });
}

// Average of the dimension's answers, ignoring "dk"; null if all are "dk". One decimal.
function dimensionScore(answers) {
  var vals = answers.filter(function (v) { return v !== 'dk'; });
  if (vals.length === 0) return null;
  var sum = vals.reduce(function (s, v) { return s + v; }, 0);
  return Math.round((sum / vals.length) * 10) / 10;
}

// Trim, limit length, and stop text from being read as a spreadsheet formula
function clean(value) {
  if (value === undefined || value === null) return '';
  var s = String(value).trim().substring(0, 300);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
}

function respond(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Optional: run this once from the Apps Script editor (select "testSubmission"
 * and press Run) to check that a row appears in the sheet. Delete that row afterwards.
 */
function testSubmission() {
  var fake = {
    postData: {
      contents: JSON.stringify({
        company_name: 'TEST editor', role: 'Employee', company_size: '1 to 9 employees',
        industry: 'Other', industry_other: 'Test', use_frequency: 'Weekly',
        task_1: 'test', task_2: '', task_3: '',
        B1: 2, B2: 1, B3: 'dk', B4: 3, B5: 'dk', B6: 'dk', B7: 'dk', B8: 0, B9: 1, B10: 2, B11: 2,
        website: '', form_version: FORM_VERSION
      })
    }
  };
  Logger.log(doPost(fake).getContent());
}
