# Guernsey Nursing Pre-Assessment (prototype)

- `index.html` – stand-alone phone app. Open in any browser; works offline. Print/PDF, download .html record, .json backup/restore.
- `google-apps-script/` – same app as a Google Apps Script web app that saves to Google Sheets + a Drive PDF. See `google-apps-script/SETUP.md`.

Built against: Guernsey Standards for Care Homes (Std 2 Contract, 3 Assessment, 4 Meeting Needs, 5 Trial visits, 7 Care plan), Nursing Homes and Residential Homes (Guernsey) Law 1976, HSC Needs Assessment Panel / Long-term Care Benefit, Capacity (Bailiwick of Guernsey) Law 2020 (LPA, Protective Authorisation), Data Protection (Bailiwick of Guernsey) Law 2017. Clinical tools: Waterlow, FRAT, Abbey Pain Scale, NICE CG32 nutrition prompts, IDDSI. Prototype – have the home's clinical lead review before live use.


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

## Home care mode and Hospital (gpa-v6)
- The first question, **What is this assessment for?**, is **Care home** or **Home care** (care in the person's own home). It decides which questions follow. You can change it later: answers are kept and questions that do not apply are hidden. Care home mode is unchanged (Residential / Nursing is still detected inside it).
- **Home care** hides the care-home-only questions (NAP, long-term care benefit, room, care home dropdowns, Residential/Nursing warnings) and adds:
  - **Home & environment** (access, key safe recorded *without* its code, utilities, smoke alarm, stairs, condition of the home, pets, oxygen and fire risks);
  - **Household, carers & support** (who lives there, informal carers, emergency contacts, pendant alarm / Lifeline, GP);
  - **Lone worker & visit safety** (risks to staff, signal, check-in / check-out);
  - **Visit pattern & service** (visits, duration, single or double-up, start date, missed-visit plan);
  - medicines support levels, reworded capacity and consent, funding for home care, and the skills match with community nurse input instead of care-home nursing.
- Guernsey, Alderney and Sark can all be chosen as the area. Provider name is free text. Home care wording uses Client, start date and provider.
- Gentle reminder to use a work device with a screen lock and to keep exports out of personal cloud storage. The 7-day clear prompt is kept.
- If a note looks like a key safe, door or alarm code, the app warns you and raises a red flag.
- **Hospital** is a new setting in both modes (as "Where is the person now?" / assessing place). Choosing it adds a **Hospital details** step: hospital (PEH, Mignot Memorial, UK hospital, Other), setting type, ward (a dropdown of the adult wards and units listed on gov.gg/hospitalwards for PEH; free text for everywhere else), discharge-ready date, discharge coordinator, discharge summary received, and infection screening. Amber flags when no discharge summary has been received, and when the person is coming from ICU or HDU and has not had an extra clinical review.
- PDF: title "Guernsey Home Care Pre-Assessment" in Home care mode, Client wording, provider, the Hospital details section, and a footer that does not claim compliance with any home care regulator.
- Printed footer: the closing "Completed using / Completed against" note now moves to the next page rather than being hidden behind the fixed confidentiality footer.
- `privacy.html`, Help and the walkthrough now cover both care homes and home care. Service worker cache is `gpa-v6`.

## Print footer fix (gpa-v7)
- The confidentiality footer used to be a fixed overlay at the bottom of every printed page, and in Chrome it covered the bottom of the content, hiding flags and rows.
- It now sits in the bottom page margin (CSS @page margin box), outside the content area, on every printed page, with the data protection note under it. The wording follows the mode (home's or provider's records policy).
- The old fixed overlay is removed. Browsers that do not support margin boxes (for example Safari on iPhone) print the confidentiality block once, at the end of the report.
- The closing note is kept with the sign-off block so it does not end up alone on a page.
- The downloaded .html record uses the same print layout.

## All ages and populations (gpa-v8)

- **Who is it for?** The first page now has six big cards: Older adult, Adult (18–64), Child or young person, Mental health, Learning disability / autism, and Complex care. Each card has a small **i** that explains who it is for, with examples; tapping the **i** does not choose the card. Then choose Care home or Home care as before (Hospital stays as a location).
- **Age rules.** Mental health, Learning disability / autism and Complex care use the date of birth (or a typed age) to apply child or adult rules. If the date of birth does not match the chosen card, a warning appears and an amber flag is added. Ages 16–17 show an amber consent banner.
- **Child or young person in a care home** is not flagged. A neutral blue note asks you to check the service is registered and staffed for under-18s, and that child safeguarding and parental consent arrangements are in place.
- **New sections** appear only for the group they apply to: consent, parental responsibility and competence; children's funding; education, development and family; safeguarding (references and dates only); mental health legal status, risk and crisis plan; learning disability / autism (communication, Hospital Passport recorded but not copied, behaviour support, restrictive practices, sensory needs); complex care skills/training and equipment.
- **Draft sections.** Child and mental health sections show "Draft – awaiting specialist clinical check" in the app and in the PDF.
- **Scores.** Every score has an internal on/off switch (the SCORES settings object), so a licence-free build is possible. MUST stays on for adults. MUST and Waterlow are off for children; FRAT is for older adults only; Abbey is not used for children. Free tools added: 4AT (delirium), and optional PHQ-9, GAD-7 and AUDIT, with credits in the PDF. Licensed tools (FLACC, Wong-Baker, STAMP, PYMS, Glamorgan, UK90, CFS, PURPOSE-T, DisDAT, HoNOS, SDQ, CRAFFT, C-SSRS, Braden QD) are not reproduced; structured non-scored questions are used instead.
- **Capacity wording** softened, because the Capacity (Bailiwick of Guernsey) Law, 2020 is coming into force in stages. "ReSPECT" is now "Advance Care Plan (ACP)".
- **Guernsey contacts** shown in the safeguarding section: MASH 01481 223182 (office hours) and out of hours via the Hospital switchboard 01481 220000 (Emergency Duty Team); Adult Safeguarding Team 01481 225960.
- The PDF title is now "Guernsey [Care Home / Home Care] Pre-Assessment – [Group]", and shows only the sections that apply.
- Switching group keeps your answers; questions that don't apply are hidden.
- Service worker cache bumped to **gpa-v8**.

## Social worker, NAP check and My directory (gpa-v9)

- **Social worker first.** The Funding step opens with the social worker presenting at the Thursday NAP panel (name, phone, email). It is printed at the top of page 1 of the PDF.
- **NAP check (care home mode).** Status, then – when a certificate is issued – certificate number, level awarded (Residential / EMI / Nursing) and date issued. The app shows the Long-term Care Benefit, the co-payment and the weekly total. The old "NAP approved level" field is merged into "Level awarded", and old "Certificate issued – …" answers are converted automatically. A note says the panel meets on Thursdays, with an optional panel date and a "Use next Thursday" button. Hidden in home care mode.
- **Funding rates** live in one settings object (defaults: Residential £636, EMI £832, Nursing £1,148, co-payment £342 per week) and can be changed in Menu › Funding rates, because they change every year.
- **Recommended care level and rationale** (Outcome step): the level plus a few lines on what was seen that day, with a read-only list of key flagged needs alongside. Printed on page 1 next to the NAP check. An amber flag appears if the level awarded doesn't match the recommended level.
- **Conditional questions.** "Does the person take any medicines?" – if No, the medicines, controlled drugs, high-risk, day-one supply, medicines management and pharmacy questions are hidden. Named GP shows after a practice is chosen; NOK phone is hidden when there is no next of kin; attorney details show only when an LPA or deputy exists; the privacy-notice date shows only once the notice is given.
- **Island dropdowns with ➕ Add new…** for pharmacy (registered pharmacies from gov.gg/pharmacies, Guernsey and Alderney, with gov.gg phone numbers), GP practice (phone numbers from each practice's website), current location / care home (phone numbers from gov.gg/article/204295) and social worker (never pre-loaded).
- **My directory.** Contacts you choose or add are saved on the device (localStorage), most recently used first, and fill in phone and email next time. Not wiped by Clear assessment. Menu › My directory lets you edit, delete, export to a file, import, or forget the directory.
- The "Draft – awaiting specialist clinical check" banners are removed from the child and mental health sections; those sections print the assessment date instead.
- Service worker cache bumped to **gpa-v9**.

## Leaflet 50 funding rates (gpa-v10)

- Default funding rates are now the Social Security Leaflet 50 figures (July 2026), as confirmed by Ray. They are weekly **totals** (care home fee including the resident's co-payment): Residential £819.77, EMI £985.18, Nursing £1,357.86. Co-payment £414.61.
- The States share (Long-term Care Benefit) is shown as total minus co-payment: Residential £405.16, EMI £570.57, Nursing £943.25. This applies in the NAP check, the PDF and Menu › Funding rates. No wording describes the rates as being "on top of" the co-payment.
- "Source: Social Security Leaflet 50, July 2026" appears beside the rates.
- Devices that saved the old v9 default rates (636 / 832 / 1,148 / 342) are switched to the new defaults. Rates a user changed themselves are kept.
- Service worker cache bumped to **gpa-v10**.

## Print footer, FRAT row, pharmacy group and Sark GP (gpa-v11)

- **Print footer appears once.** The red "Confidential…" footer and the data protection paragraph now print once only, in the bottom page margin (34 mm), on every page. Browsers that cannot print page-margin footers (for example Safari) still print the block once at the end of the report.
- **Dependency summary (printed and on screen):** the "FRAT falls risk" row is left out when FRAT does not apply (anyone under 65), instead of showing "—". It still shows for people aged 65 or over. Waterlow is unchanged.
- **Pharmacy list:** 420 Pharma (01481 666520) is moved out of "Independent pharmacies" into its own group, "Specialist (medicinal cannabis only)". Name and number are unchanged, so saved assessments and My directory entries still match.
- **GP list:** Sark Medical Practice is now in the care home GP list as well as the home care list (one shared list).
- Service worker cache bumped to **gpa-v11**.

## Tap buttons, home care provider and Operations Manager (gpa-v12)

- **Tap buttons instead of short dropdowns.** Any plain dropdown with 2 to 6 choices (for example sex, yes/no answers, where the assessment is taking place, mobility, transfers, continence, Abbey pain scores, PHQ-9 / GAD-7 answers, risk levels, "Can we meet needs?", assessor role) is now a row of large buttons. Tap to choose, tap again to clear. The buttons are keyboard-friendly and screen-reader friendly (each is a pressed / not pressed button inside a labelled group), and at least 48 px tall. Underneath, the same field with the same name and the same saved values is still there, so saved v10 and v11 assessments, backups, the downloaded .html record and all the logic (flags, scores, show/hide questions, "can we meet needs" suggestion) work exactly as before. The printed report and PDF show the chosen answer as text, as before.
- **Long lists stay as dropdowns:** GP practices, pharmacies, care homes and current location, social worker / My directory, island and parish, hospital type and ward, funding and NAP, LPA, next of kin, diet, children's pain score, mental health status and any other list of more than 6 choices or grouped by heading.
- **Home care provider is hidden for care homes.** In a care home assessment the "Home care provider / agency" field no longer appears. It still shows for home care. If an older care home record already has a provider saved in that field, the field still shows so nothing is lost. In **My details** the provider box sits behind a switch, "I also do home care assessments for a provider", which is off unless a provider is already saved (and shown straight away when the setting is home care). A provider saved in My details is no longer copied into care home assessments. In the hospital step there is a new optional switch, "Had a home care provider before admission".
- **Operations Manager** is added to the assessor Role list and the My details Role list (care home and home care). There is a new optional **Reviewed by** name and reviewer role (Operations Manager, Home Manager / Matron, Other) on the assessor step, and an optional review signature pad. The sign-off table on the PDF and .html record shows "Manager / Operations Manager review – name, signature & date", with the name, role and signature filled in if they were entered. Records saved before v12 load as before and print the same blank review row.
- Service worker cache bumped to **gpa-v12**.


## December 2026 update (gpa-v13)
- **NICE CG32 clinical nutrition flags replace BAPEN MUST:** Removed the embedded BAPEN MUST calculator and branding to eliminate commercial software licence exposure. Added six tap-friendly NICE CG32 malnutrition risk flags, a neutral BMI reference helper, and an optional manual **"Hospital / referring MUST score (if supplied)"** field (referring-team information only). Legacy v10/v11/v12 records with saved MUST scores automatically carry them into the optional referring MUST field so zero saved data is lost.
- **Clinical safety & decision-logic fixes:** Fixed the Waterlow "Healthy" skin bug (Healthy and abnormal skin categories are now mutually exclusive, and Healthy can never zero out abnormal skin points); fixed the FRAT incomplete automatic-high display so it reads `High risk (automatic trigger — score incomplete)`; clarified manual fallback labels; reframed the skills & resources match as a **non-binding clinician review summary** that never suggests green **Yes** while any red flag is active; updated per-tool credits (including the full Abbey Pain Scale acknowledgement).
- **Security & data safety:** Added strict data-URL validation (`data:image/(png|jpeg|jpg|webp|gif);base64,...`) and HTML escaping for imported signatures and photos on screen, in PDFs, and in exported `.html` records; added a confirmation prompt before importing a `.json` backup overwrites the active assessment.
- **Governance & white-label sign-off:** Added visible **App version (`gpa-v13`)** and **Scoring version (`1.0`)** in the app header, Sections menu, printed/PDF report body, and exported `.html` record; added **Operations and Clinical Manager** to role selectors; kept clinical sign-off fields fully editable per home with no personal names hardcoded.
- **Manual updates (no silent auto-updates):** Removed automatic `skipWaiting()` from `sw.js`, switched navigation requests to cache-first from the pinned version cache, and added an **"Update available — a new version is ready"** banner (**Update now** / **Later**).
- **Post-print prompt & local sharing safeguards:** Upgraded the post-print/export prompt to **"Printed / saved. What next?"** with **Delete from this phone**, **Print / save again**, and **Keep for now**, and extended the share warning with local Bluetooth / AirDrop device-check safeguards.

## December 2026 update (gpa-v14)
- **One-tap TBC section bypass:** Added a tap-friendly **"Mark unanswered as TBC & continue"** button on every assessment section (except Start and Review). Tapping it fills blank visible text fields with `TBC` without overwriting anything already entered, records the section in `tbcSections` (persisted in `localStorage` and `.json` backups), and advances to the next section. Returning to a TBC section offers quick **Clear TBC mark** and **Clear all TBC text in this section** helpers. Review and printed/exported PDFs include a formal **"Items marked TBC (to be confirmed on admission / follow-up)"** clinical summary block whenever any TBC items exist.
- **Gamified on-screen progression (screen-only):** Added a sticky live progress bar (`X of Y sections · N%` plus an amber `N TBC` pill), green `✓` / amber `TBC` section badges in the Sections menu, crisp tap animations, and non-blocking auto-dismissing micro-reward toasts at milestones (respecting `prefers-reduced-motion`). Strictly isolated to `@media screen` so printed PDFs and exported `.html` records remain 100% formal and inspection-proof.
- **Version bump:** App version bumped to `gpa-v14` (Scoring `1.0` unchanged); service worker cache bumped to `gpa-v14` with manual update banner intact.

## December 2026 update (gpa-v15)
- **Clean collapsing-choice UI:** Every single-choice option group across the assessment and clinical tools (Waterlow, FRAT, Abbey, 4AT, PHQ-9, GAD-7, AUDIT, matching, plus Start-step Who & Setting pickers) now folds down cleanly the moment an option is tapped, leaving only a compact navy checkmark pill (`✓ Chosen option`) and an accessible **Change** button on the same row. Tapping **Change** (or tapping the pill) re-expands all choices in one tap, and tapping a new choice (or the current one) folds it cleanly back down.
- **Restored calm state:** Saved assessments restored from `localStorage` or `.json` backups open with already-answered single-choice questions neatly collapsed, keeping screens short and easy to scan on a phone. Multi-select groups (such as NICE CG32 nutrition flags and Waterlow skin/risk checkboxes) stay open so clinicians can tick all that apply without interruption.
- **Compact Mode & Who context bar:** Collapsed the top Mode override buttons into a single `Mode: Nursing [Change]` row matching the `Who` bar; tapping **Change** expands `Auto | Residential | Nursing` and folds back once chosen.
- **Print/PDF purity & version bump:** All **Change**/**Clear** controls and collapse wrappers are strictly screen-only (`.no-print` / `@media print`) so printed PDFs and exported `.html` records remain 100% formal and inspection-proof. App version and service worker cache bumped to **gpa-v15** (Scoring **1.0** unchanged).
