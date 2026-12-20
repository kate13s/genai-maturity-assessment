# GenAI maturity self assessment

A one page website for the MSc thesis *Business value from everyday Generative AI use in Swiss SMEs* (Kateryna Shevelieva, MSc Business Information Systems, FHNW School of Business, Olten).

Interviewees fill in a short AI maturity self assessment before the expert interview. Each submission is saved as one row in a Google Sheet, and the person sees their maturity profile as a radar chart.

**Live page:** https://kate13s.github.io/genai-maturity-assessment/

This is a personal student project, not an official FHNW page.

## Files

| File | What it does |
|---|---|
| `index.html` | The page: introduction, explanation of AI maturity, the form and the result area |
| `style.css` | Layout and colours |
| `script.js` | Questions of Part B, checking the form, scoring, sending to Google, radar chart. **The web app URL goes at the top of this file.** |
| `apps-script/Code.gs` | The Google Apps Script that writes each submission into the Google Sheet |

## Privacy

- No cookies, no analytics, no tracking.
- No IP addresses are stored (Google Apps Script does not pass them to the script, and the script only writes the answers).
- The only external file loaded is the chart library Chart.js from cdn.jsdelivr.net.
- A hidden "honeypot" field catches spam bots: if it is filled in, the submission is ignored.

---

## Setup: step by step

You only need to do this once. It takes about 10 minutes.

### Step 1: Create the Google Sheet

1. Go to https://sheets.google.com and sign in with your Google account.
2. Click **Blank spreadsheet** (the big "+").
3. Give it a name at the top left, for example `GenAI maturity responses`.
4. Leave the sheet empty. The script writes the header row (Step 2, point 6, or automatically with the first submission).

### Step 2: Add the script

1. In the sheet, open the menu **Extensions > Apps Script**. A new tab opens with a code editor.
2. On the left you see a file called `Code.gs`. Click it, select all the code in the editor (Cmd+A on Mac, Ctrl+A on Windows) and delete it.
3. Open [`apps-script/Code.gs`](apps-script/Code.gs) in this repository, click the **Copy raw file** button (two squares icon, top right of the code), and paste it into the editor.
4. Click the **Save** icon (floppy disk) or press Cmd+S / Ctrl+S.
5. At the top, click on "Untitled project" and rename it, for example `GenAI assessment`.
6. Create the header row: in the toolbar above the code, choose **setupSheet** in the function list and click **Run**. The first time, Google asks for permission (see Step 3, point 5, for what to click). Afterwards, row 1 of your sheet shows the column names in bold.

### Step 3: Deploy as a web app

1. In the Apps Script editor, click the blue **Deploy** button (top right) > **New deployment**.
2. Next to "Select type", click the gear icon and choose **Web app**.
3. Fill in:
   - **Description:** `v1`
   - **Execute as:** **Me** (your email address)
   - **Who has access:** **Anyone**
4. Click **Deploy**.
5. Google asks you to authorise access. Click **Authorize access** and choose your Google account.
   - If you see "Google hasn't verified this app": click **Advanced**, then **Go to GenAI assessment (unsafe)**. This is normal for your own scripts: you are the developer.
   - Click **Allow**. The script only gets access to the spreadsheet it is attached to (the `@OnlyCurrentDoc` line at the top of the code makes sure of that).
6. You now see the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy.../exec`. Click **Copy**.

Quick check: paste the URL into a new browser tab. You should see `{"status":"online"}`.

### Step 4: Put the URL into script.js

1. Open [`script.js`](script.js) in this repository on GitHub.
2. Click the **pencil icon** (Edit this file) at the top right.
3. In line 5, replace `PASTE_YOUR_WEB_APP_URL_HERE` with your URL. Keep the quotes:
   ```js
   const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfy.../exec";
   ```
4. Click **Commit changes...** and then **Commit changes** again.
5. Wait 1 to 2 minutes until GitHub Pages has updated the site.

(If you work with the files on your computer instead: change the line there, then run `git add script.js`, `git commit -m "Set web app URL"` and `git push`.)

### Step 5: Test

1. Open the live page and fill in the form once completely.
2. Fill it in a second time and choose **I don't know** for a few questions (for example both B6 and B7, so that Governance shows as "not assessed").
3. Open the Google Sheet: there should be a header row and two new rows with the timestamp, the answers and the scores.
4. Check the scores: each dimension is the average of its questions, ignoring "I don't know". If all are "I don't know", the score cell is empty. `dk_count` is the number of "I don't know" answers.
5. **Delete the test rows** (right-click the row number > Delete row). Keep the header row.

---

## If you change the script later

Changes to `Code.gs` only take effect after a new version is deployed:
**Deploy > Manage deployments > pencil icon (Edit) > Version: New version > Deploy.**
The URL stays the same, so you do not need to change `script.js`.

## Sheet columns

`timestamp, company_name, role, company_size, industry, industry_other, use_frequency, task_1, task_2, task_3, B1, B2, B3, B4, B5, B6, B7, B8, B9, B10, B11, score_strategy, score_people, score_governance, score_technology, score_processes, dk_count, form_version`

- B1 to B11: `0`, `1`, `2`, `3` or `dk` (I don't know)
- Scores: calculated by the script on Google's side, one decimal, empty if not assessed
- `form_version`: `v2` (11 questions in Part B; `v1` had 10)

## Scoring

| Dimension | Questions |
|---|---|
| Strategy and leadership | B1, B2, B3 |
| People and skills | B4, B5 |
| Governance | B6, B7 |
| Technology and data | B8, B9 |
| Processes and measurement | B10, B11 |

Dimension score = average of the dimension's answers, ignoring "I don't know", shown with one decimal. If all answers of a dimension are "I don't know", the dimension is "not assessed".
Labels: 0 None, 1 Initial, 2 Defined, 3 Integrated; any score in between (for example 1.5, or 1.3 and 1.7 for the three Strategy questions) = "between [lower level] and [higher level]".

If the sheet still has the old v1 header (10 questions) and no answers yet, the script replaces the header automatically. If it already holds answers in the old layout, new answers go to a new tab `responses_v2` instead, so old and new columns never mix.

## Troubleshooting

- **The page says the answers could not be saved:** check that the URL in `script.js` is correct, starts with `https://script.google.com/` and ends with `/exec`.
- **No new row appears in the sheet:** in the deployment, "Who has access" must be **Anyone** (not "Anyone with a Google account"). Also check the script's executions: in the Apps Script editor, click **Executions** (list icon on the left).
- **Changes to the page do not appear:** GitHub Pages takes 1 to 2 minutes; reload the page with Cmd+Shift+R / Ctrl+Shift+R.
