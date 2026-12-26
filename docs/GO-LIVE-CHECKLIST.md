# Before combining branch `teacher-holiday-and-interactive` into `main`

Nothing on this branch is live on vedya.live yet.

## What this branch contains
- Teacher holiday requests and founder tracking (`portal/index.html`)
- Interactive chapters for Class 10, 11 and 12 (`interactive/index.html`)
- Class sessions, DPP homework and teaching tracker (`portal/index.html`, `portal/dpp-bank.json`)

## Do at the time of combining
1. Firebase > Firestore > Rules: keep existing rules, paste `firebase/holiday-rules.txt`,
   then `firebase/teaching-rules.txt` below it, and press Publish.
2. Add every teacher's Gmail to the VEDYA team as Teacher.
3. Tell teachers that session time and class accuracy are visible to the founder and student success manager.
4. After merging, try once on a phone: teacher starts a session, marks it done, sends a DPP;
   founder approves; a student with access submits it; teacher checks it.
   The screens were tested with a stand-in database only, not the real Firebase.

## Still pending
- New session format for Class 10 chapters (they are not yet in Class sessions or DPP)
- Remaining Class 11 and 12 chapters (20 of 56 and 8 of 50 built)
- After adding chapters, regenerate `portal/dpp-bank.json` so they appear for teachers
- Picture story: done for DNA session 1 only. Hand-written teacher challenges: DNA 1, Work Energy 1, Bonding 3, Electricity (Class 10) 2
- Proper 2, 3 and 5 mark written questions
- Homework goes to a whole class, not one batch
- Subject teacher check of answer keys
