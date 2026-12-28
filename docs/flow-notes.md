# Mission Request System — 38-step flow reference

Companion notes for the step-by-step guide deck (`index.html`). Each step corresponds to one screenshot in
`public/images/steps/step-01.png … step-38.png` and one slide (slide number = step + 3).

> **Numbering:** the original screenshots were numbered 1–39 and skipped 4 (the original file `5.` is the
> 4th step). The deck numbers steps sequentially 1–38. Original → step map is in
> `public/images/steps/index.json` (also reproduced in the table below).
>
> **Red markers in the screenshots** (① ② ③ …) are the author's click callouts inside each capture. They
> are not slide numbers — each slide carries its own step number in the gold tile.

System: Khmer web app branded “ក្រសួងរ៉ែ និងថាមពល” (test workspace “B-TEST សម្រាប់ Test”) for **in-country
mission requests** (ស្នើសុំបេសកកម្មក្នុងប្រទេស). Demo request: **MME-MS-000306**.

Roles/offices seen in the screenshots:

| Office / role (Khmer) | English | Steps |
| --- | --- | --- |
| ការិយាល័យកិច្ចការទូទៅ នៃនាយកដ្ឋានផែនការនិងថាមពល | Requester's office | 1–10, 32–36 |
| ប្រធាននាយកដ្ឋានផែនការនិងថាមពល | Head of Department | 11–13 |
| លេខាធិការដ្ឋាន | Secretariat | 14–15, 23–24 |
| អគ្គលេខាធិការដ្ឋាន | General Secretariat | 16–17, 25–27 |
| ឯកឧត្តមរដ្ឋមន្ត្រី | Minister | 18–19 |
| រដ្ឋលេខាធិការទទួលបន្ទុកលិខិតបញ្ជារបេសកកម្ម | Secretary of State office (mission letters) | 20–22 |
| ការិយាល័យរដ្ឋបាល និងកិច្ចការទូទៅ នៃនាយកដ្ឋានរដ្ឋបាល | Admin & general affairs office | 28–31, 37–38 |

---

## Phase 1 — Create the request (steps 1–10)

| Step | Orig # | Screen | What to do | Key status / result |
| --- | --- | --- | --- | --- |
| 1 | 1 | Home — “តាមដានសំណើ” (request tracking) list, office sidebar | Sign in, open the tracking page | — |
| 2 | 2 | Office selected (requester's office) | Click **“+ បង្កើតសំណើ”** (marked ①) | — |
| 3 | 3 | Checklist menu under the button | Choose **“ស្នើសុំបេសកកម្មក្នុងប្រទេស”** (in-country mission request, ②) | — |
| 4 | 5 | Request form — “ព័ត៌មានសំណើ” + “ព័ត៌មានអ្នកចូលរួម” | Fill requesting unit, request letter no. (auto), reference, request text | — |
| 5 | 6 | Modal “ជ្រើសរើសអ្នកចូលរួម” | Search & tick participants (3 selected), click “យល់ព្រម” | — |
| 6 | 7 | Participants table + modal “កែប្រែ” | Set role, tick “ប្រធានប្រតិភូ” (delegation head) / “អ្នកបើកបរ” (driver); counters update (3 people, 1 car, រថយន្ត) | — |
| 7 | 8 | Section “ព័ត៌មានអំពីការចុះបេសកកម្ម” + modal “អាសយដ្ឋាន” | Click “បន្ថែមទីតាំង”, pick province/district/commune/village + map point, save | — |
| 8 | 9 | Modal “ជ្រើសរើសខេត្ត” | Choose departure point (រាជធានីភ្នំពេញ), destination, travel distance (e.g. 200) | — |
| 9 | 10 | Same modal again | Repeat “បន្ថែមទីតាំង” for each additional stop | — |
| 10 | 11 | Bottom of form (dates, stay period, programme, attachments, notes) | Review and click **“បញ្ជូនសំណើ”** (④) | Submitted → appears to department head |

## Phase 2 — Department review & Secretariat (steps 11–15)

| Step | Orig # | Screen | What to do | Key status / result |
| --- | --- | --- | --- | --- |
| 11 | 12 | Department head list (“ប្រធាននាយកដ្ឋានផែនការនិងថាមពល”) | New request **MME-MS-000306** in row 1 (⑤) | — |
| 12 | 13 | Detail “ព័ត៌មានលម្អិត” — PDF “លិខិតស្នើសុំបេសកកម្ម” | Open the request and review the generated request letter (QR + request no.) | — |
| 13 | 14 | Detail scrolled — “ព័ត៌មានសម្រេច” | Select **“ឯកភាព”** (agree), optional comment, click **“បញ្ជូនទៅមុខ”** (⑦) | Review & forward → Secretariat (ពិនិត្យ និងបញ្ជូន) |
| 14 | 15 | Secretariat list (“លេខាធិការដ្ឋាន”) | Open the request in row 1 (⑧) | ពិនិត្យ និងបញ្ជូន |
| 15 | 16 | Detail “ពិនិត្យ និងបញ្ជូន” | Review signed letter; under “ប្រតិបត្តិការឯកសារ” select **“ឯកសារត្រឹមត្រូវ”** (documents valid); click **“បញ្ជូនទៅមុខ”** (⑨) | Awaiting General Secretariat (រង់ចាំអគ្គលេខាធិការដ្ឋាន…) |

## Phase 3 — General Secretariat & Minister (steps 16–19)

| Step | Orig # | Screen | What to do | Key status / result |
| --- | --- | --- | --- | --- |
| 16 | 17 | General Secretariat list (“អគ្គលេខាធិការដ្ឋាន”) | Open the request in row 1 (⑩) | រង់ចាំអគ្គលេខាធិការដ្ឋានពិនិត្យនិងសម្រេច… |
| 17 | 18 | Detail “ពិនិត្យសម្រេច” | Confirm the letter and click **“បញ្ជូនទៅមុខ”** (⑫) | Awaiting Minister (រង់ចាំឯកភាពពីឯកឧត្តមរដ្ឋមន្ត្រី) |
| 18 | 19 | Minister list (“ឯកឧត្តមរដ្ឋមន្ត្រី”) | Open the request in row 1 (⑬) | រង់ចាំឯកភាពពីឯកឧត្តមរដ្ឋមន្ត្រី |
| 19 | 20 | Detail “ពិនិត្យសម្រេច” (with Minister signature & stamp) | Select **“ឯកភាព”**, confirm date 25/12/2026, click **“បញ្ជូនទៅមុខ”** (⑮) | Secretary of State review (រដ្ឋលេខាធិការពិនិត្យសម្រេច) |

## Phase 4 — Secretary of State & mission-letter sign-off (steps 20–27)

| Step | Orig # | Screen | What to do | Key status / result |
| --- | --- | --- | --- | --- |
| 20 | 21 | Secretary of State office list (“រដ្ឋលេខាធិការទទួលបន្ទុកលិខិតបញ្ជារបេសកកម្ម”) | Open the request in row 1 (⑯) | រដ្ឋលេខាធិការពិនិត្យសម្រេច |
| 21 | 22 | Detail “ពិនិត្យសម្រេច” — mission letter number 17987 | Review generated **“លិខិតបញ្ជាបេសកកម្ម”** (now 2 docs in the tree: mission letter + request letter) | — |
| 22 | 23 | Detail scrolled — “ព័ត៌មានសម្រេច” | Select “ឯកភាព”, confirm date, click **“បញ្ជូនទៅមុខ”** (⑱) | Back to Secretariat — ពិនិត្យ និងបញ្ជូន |
| 23 | 24 | Secretariat list | Open the request in row 1 (⑲) | ពិនិត្យ និងបញ្ជូន |
| 24 | 25 | Detail “ពិនិត្យ និងបញ្ជូន” (mission letter selected) | Select **“ឯកសារត្រឹមត្រូវ”** (documents valid), click **“បញ្ជូនទៅមុខ”** (㉑) | Forward to General Secretariat |
| 25 | 26 | General Secretariat list | Open the request in row 1 (㉒) — status: signing the mission-phase letter | ចុះហត្ថលេខាលើលិខិតចុះចំណាក់កាល… |
| 26 | 27 | Detail “ចុះហត្ថលេខាលើលិខិតចុះចំណាក់កាល” | Document tree now has 3 files: the mission-phase letter (new), “លិខិតបញ្ជាបេសកកម្ម”, “លិខិតស្នើសុំបេសកកម្ម” | — |
| 27 | 28 | Detail scrolled — “ព័ត៌មានសម្រេច” | Select “ឯកភាព”, confirm date, click **“បញ្ជូនទៅមុខ”** (㉔) | For print & stamp (រង់ចាំ Print សំណុំឯកសារ និងបោះត្រា) |

## Phase 5 — Print, stamp & notify (steps 28–32)

| Step | Orig # | Screen | What to do | Key status / result |
| --- | --- | --- | --- | --- |
| 28 | 29 | Admin & general affairs office list | Open the request in row 1 (㉕) — row 2 is a rejected request | រង់ចាំ Print សំណុំឯកសារ និងបោះត្រា |
| 29 | 30 | Detail “Print សំណុំឯកសារ និងបោះត្រា” (3 docs in tree) | Print/stamp the set, click **“បញ្ជូនទៅមុខ”** (㉗) | Preparing document set (រៀបចំសំណុំឯកសារបេសកកម្មជូនអ្នកស្នើសុំ) |
| 30 | 31 | Admin office list (status updated) | Open the request in row 1 (㉘) | រៀបចំសំណុំឯកសារបេសកកម្មជូនអ្នកស្នើសុំ |
| 31 | 32 | Detail “បានរៀបចំសំណុំឯកសារជូនអ្នកស្នើសុំ” | Confirm the files, click **“បញ្ជូនទៅមុខ”** (㉚) → system notifies the requester | Requester notified |
| 32 | 33 | Notification centre “សារជូនដំណឹង” over the requester's list | Read the notice: collect the mission documents at the admin & general affairs office | Documents ready (ឯកសាររួចរាល់) |

## Phase 6 — Collect, return & close (steps 33–38)

| Step | Orig # | Screen | What to do | Key status / result |
| --- | --- | --- | --- | --- |
| 33 | 34 | Requester's office list | Row 1 now shows **“ទទួលសំណុំឯកសារ”** (document set received) — highlighted in red | ទទួលសំណុំឯកសារ |
| 34 | 35 | Detail “បានទទួលឯកសារ” (signed request letter preview) | Click the blue button **“បានទទួលឯកសារ”** (confirm receipt, ㉝) | Receipt confirmed → រង់ចាំបញ្ជូនឯកសារ |
| 35 | 36 | Requester's office list | Row 1 now shows **“រង់ចាំបញ្ជូនឯកសារ”** (waiting to hand over the documents) | រង់ចាំបញ្ជូនឯកសារ |
| 36 | 37 | Detail “ប្រគល់ឯកសារ” | Click the blue button **“ប្រគល់ឯកសារ”** (hand over documents, ㊱) | Handed over to the admin office |
| 37 | 38 | Admin office list | Row 1 shows **“ទទួលសំណុំឯកសារ”** (document set received, returned) | ទទួលសំណុំឯកសារ |
| 38 | 39 | Detail “បានទទួលឯកសារ” (signed letter preview) | Click the blue button **“បានទទួលឯកសារ”** (confirm receipt, ㊴) | Completed — flow closed |

---

## Status reference (as displayed in the UI)

| Khmer status | English meaning | Seen at step |
| --- | --- | --- |
| ពិនិត្យ និងបញ្ជូន | Review & forward | 13–14, 22–23 |
| រង់ចាំអគ្គលេខាធិការដ្ឋានពិនិត្យនិងសម្រេច… | Awaiting General Secretariat review & decision | 15, 16 |
| រង់ចាំឯកភាពពីឯកឧត្តមរដ្ឋមន្ត្រី | Awaiting Minister's approval | 17, 18 |
| រដ្ឋលេខាធិការពិនិត្យសម្រេច | Secretary of State review & decision | 19, 20 |
| ចុះហត្ថលេខាលើលិខិតចុះចំណាក់កាល… | Signing the mission-phase letter | 24, 25 |
| រង់ចាំ Print សំណុំឯកសារ និងបោះត្រា | Awaiting printing & stamping of the document set | 27, 28 |
| រៀបចំសំណុំឯកសារបេសកកម្មជូនអ្នកស្នើសុំ | Preparing the mission document set for the requester | 29, 30 |
| ទទួលសំណុំឯកសារ | Document set received | 33, 37 |
| រង់ចាំបញ្ជូនឯកសារ | Waiting to hand over the documents | 35 |

## Documents generated in the flow

1. **លិខិតស្នើសុំបេសកកម្ម** — request letter, generated on submission (QR + request no. MME-MS-000306).
2. **លិខិតបញ្ជាបេសកកម្ម** — mission letter, generated after the Minister's approval (No. 17987).
3. **លិខិតចុះចំណាក់កាល…** — mission-phase letter, prepared for General Secretariat sign-off.

## Screenshot → step mapping (original files)

| Step | Original # | File in `public/images/` (source) | Deck file |
| --- | --- | --- | --- |
| 1–3 | 1–3 | `1.`, `2.`, `3.` | `steps/step-01.png … step-03.png` |
| 4–38 | 5–39 | original file number = step + 1 (no `4.` exists) | `steps/step-04.png … step-38.png` |

Exact original names (Khmer) are listed in `public/images/steps/index.json`.
