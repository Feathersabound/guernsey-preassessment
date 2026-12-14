# Guernsey Nursing Pre-Assessment – Google set-up (about 2 minutes)

This puts the pre-assessment on your Google account, so every finished assessment is
logged in a Google Sheet and saved as a PDF in your Google Drive.

## 1. Make the project
1. On a computer, go to **script.google.com** and click **New project**.
2. Click "Untitled project" at the top and rename it **Nursing Pre-Assessment**.

## 2. Paste in the two files
1. **Code.gs** – delete what's there and paste in everything from `Code.gs`.
2. Click **+** next to Files, choose **HTML**, name it **Index** (no ".html"), delete what's
   there and paste in everything from `Index.html`.
3. Click the save icon.
   *(Optional: tick "Show appsscript.json" in Project Settings and paste in `appsscript.json`
   so the time zone is set to Guernsey.)*

## 3. Publish it as a web app
1. Click **Deploy → New deployment**, then the cog, choose **Web app**.
2. *Execute as:* **Me**. *Who has access:* **Only myself** (safest – health data).
   If the home uses Google Workspace, you can pick "Anyone in [your organisation]" so nurses can use it.
3. Click **Deploy**, then **Authorise access** and allow it (Google will warn it's unverified
   because you wrote it – click *Advanced → Go to Nursing Pre-Assessment*).
4. Copy the **Web app URL**.

## 4. Put it on your phone
Open the Web app URL on your iPhone in Safari, tap **Share → Add to Home Screen**.
It now opens like an app.

## Using it
- Tap through the short steps (☰ Sections jumps anywhere). It saves as you go on the phone.
- The last step shows **red/amber flags** and anything still unanswered.
- **Save to Google Drive & Sheet** – logs it in the "Guernsey Pre-Assessments" sheet and files a PDF
  in the "Guernsey Nursing Pre-Assessments" Drive folder (both created the first time).
- **Print or Save as PDF** – prints on paper or saves a PDF.
- **Download record (.html)** / **backup (.json)** – copies for a computer or your records system;
  **Open a saved assessment** reloads a .json backup.

## Change the home's name
In `Index.html`, near the top of the script, change `var HOME_NAME = "Care Home";`.

## Privacy
Assessments are special-category health data under the Data Protection (Bailiwick of Guernsey) Law, 2017.
Keep the Drive folder unshared or shared only with authorised staff, and use "Start a new assessment"
to clear a phone after saving.

## Data protection – please read
- **Use only the care home's work Google account** (Google Workspace) to create and run this web app.
  Never set it up in a personal Gmail / Google account: assessments contain special-category health data
  under the Data Protection (Bailiwick of Guernsey) Law 2017.
- Keep the Sheet and Drive folder unshared, or shared only with authorised staff.
- The Google version now includes the same additions as the phone app: the Privacy & consent step, care-home
  and GP dropdowns, the MUST, Waterlow, FRAT and Abbey calculators, key dates, the dependency guide and
  photos. Photos are stored in the browser on that device and are included in the PDF, the .html record and
  the .json backup. They are **not** uploaded as separate files to Drive, apart from appearing inside the PDF.
- Use "Clear this assessment from this phone" (Sections menu or Review screen) to wipe answers and photos.
