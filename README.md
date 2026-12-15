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
