# Guernsey Nursing Pre-Assessment (prototype)

- `index.html` – stand-alone phone app. Open in any browser; works offline. Print/PDF, download .html record, .json backup/restore.
- `google-apps-script/` – same app as a Google Apps Script web app that saves to Google Sheets + a Drive PDF. See `google-apps-script/SETUP.md`.

Built against: Guernsey Standards for Care Homes (Std 2 Contract, 3 Assessment, 4 Meeting Needs, 5 Trial visits, 7 Care plan), Nursing Homes and Residential Homes (Guernsey) Law 1976, HSC Needs Assessment Panel / Long-term Care Benefit, Capacity (Bailiwick of Guernsey) Law 2020 (LPA, Protective Authorisation), Data Protection (Bailiwick of Guernsey) Law 2017. Clinical tools: Waterlow, MUST, IDDSI. Prototype – have the home's clinical lead review before live use.


## December 2026 update (gpa-v3)
- **Privacy & consent** step before personal details; device-only data notice on the first screen.
- **Clear this assessment from this phone** in the Sections menu, on the Review screen and in the after-export reminder (also deletes photos). Prompt to clear a saved assessment older than 7 days.
- After printing or downloading: reminder to file the record in the home's approved records system and delete local copies.
- Data protection footer on every printed/PDF page and in the .html record.
- Dropdowns of Guernsey/Alderney care homes (States of Guernsey list) for "Assessing care home" and "Current location / transferring from"; GP practice/surgery dropdown plus named GP.
- "Day care" added to type of care requested.
- Automatic scores: MUST (BAPEN, with ulna/MUAC/subjective alternatives), Waterlow (revised 2005), FRAT falls risk (Peninsula Health), Abbey Pain Scale; age from DOB; key dates; dependency guide; flag counts; score charts on the PDF.
- **Photos & attachments** step: camera or library, consent gate, type/caption/body location, stored in IndexedDB, included in PDF, .html record and .json backup.

### Pre-admission scope and later additions (same gpa-v3 update)
- **Pre-admission focus, not a care plan.** Each score (MUST, Waterlow, FRAT, Abbey) shows the score, the risk band and a one-line "Flag for care planning" note. The FRAT action checklist is removed. Only the planned admission date is kept (the care plan due and review dates are gone). The dependency summary stays as a guide only.
- **Allergies** at the top of the first screen (None known / list).
- **Infection status:** MRSA, C. diff, ESBL, recent D&V, other alerts, isolation needed.
- **Behaviour/safety risks:** wandering/exit-seeking, distress/aggression, smoking, self-harm, safeguarding, each with notes.
- **Equipment needed on day one:** hoist and sling size, bariatric, pressure mattress, sensor mat, bed rails, plus a short "Needed on admission" checklist.
- **Can we meet needs? – matching** step: clinical presentation summary, a skills & resources match (18 care needs, each marked needed and whether the home can provide it), and a suggested outcome. Any "No" is a red flag and "with training or support" is an amber flag. Fairness prompts cover reasonable adjustments, seeking the views of the person/family, and telling people the reasons if declining.
- **Outcome:** "Can we meet needs?" is Yes / Yes with conditions / No, with checks on registration category, staffing and equipment, plus reasons.
- **NAP:** an inline warning appears when there is no NAP certificate (No / Not yet referred / Awaiting panel / Unknown). This is an amber flag, or red if the answer is No and long-term residential or nursing care is requested.
- **Signature pads** for the assessor and the person/representative. They are saved in the record, the backup and the PDF.
- **My details:** assessor name, role and assessing home, stored separately on the device and filled into every new assessment. "Clear this assessment" keeps them; "Forget my details" removes them. The NMC PIN field is removed.
- **Share** buttons for the record and backup, with a warning to use a secure route only.
- **Add to Home Screen** helper (iPhone/iPad steps, or an Android install button), a first-run welcome walkthrough, and a **Help** page with a **How to use** menu item.
- **Data protection disclaimer** on the first screen (collapsible), in Help, in My details, and in small print in the PDF footer.
- **Blue colour scheme.** Key items are highlighted in blue panels: allergies, infection, DNACPR, safety risks, the decision, score summary and flags. Red, amber and green are used only for risk bands and flags.
- **New home-screen icon** (`icon.svg` is the source), including a maskable 512 icon.
- `quick-start.pdf` (one-page A4 guide) and `qr.png` (QR code linking to the app).

## Residential mode (gpa-v4)
- Automatic **Residential / Nursing mode**, shown as a badge at the top with an Auto / Residential / Nursing override.
  - Residential mode applies when residential care is requested, or when the assessing home is in the Residential group (or Alderney).
  - Nursing mode applies when nursing care is requested or the assessing home is a nursing home.
  - Dual-registered homes follow the care type.
- The title and PDF header switch between "Residential" and "Nursing", and the PDF shows the mode.
- In Residential mode, nursing-only needs in the matching step show a red warning, with a "Community nursing support agreed" toggle that downgrades it to amber. These feed into the flags and the suggested outcome.
- New **NAP approved level** field. A mismatch between the NAP level and the mode shows a warning: amber when the NAP level is nursing in Residential mode, red when the NAP level is residential in Nursing mode.
- In Residential mode, plain-English "What this means" notes appear under MUST, Waterlow, FRAT and Abbey.
