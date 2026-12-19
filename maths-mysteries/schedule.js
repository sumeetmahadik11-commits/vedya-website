/* VEDYA Maths Mysteries: settings and batch timings shown on the student dashboard.
   To change anything, edit only the text between the quote marks (or the numbers) and save.
   start : first class date as YYYY-MM-DD, e.g. "2027-01-05". Leave "" until the date is fixed
           (while it is empty, students can open all 15 days).
   time  : class time as students should read it, e.g. "5:00 PM to 6:00 PM"
   days  : class days, 1 = Monday ... 6 = Saturday, 0 = Sunday
   join  : the live class link (Zoom, Google Meet, etc.) */
window.MM_SCHEDULE = {
  c67: { batch: "Mystery Club 6–7", start: "", time: "", days: [1,2,3,4,5,6], join: "" },
  c78: { batch: "Mystery Club 7–8", start: "", time: "", days: [1,2,3,4,5,6], join: "" },
  c9:  { batch: "Mystery Club 9",   start: "", time: "", days: [1,2,3,4,5,6], join: "" }
};
/* partA / partB : number of questions in the daily practice after each class
   whatsapp      : VEDYA WhatsApp number (country code + number, no + sign)
   fullCourse    : where the "Join the full course" buttons go */
window.MM_CONFIG = {
  partA: 30,
  partB: 30,
  whatsapp: "918010996985",
  fullCourse: "../index.html#courses",

  /* HOMEWORK UPLOAD LINK
     Paste your Google Form link between the quotes below, for example:
     homeworkForm: "https://forms.gle/AbC123xyz"
     Leave it empty ("") and students see "Upload opens soon" instead. */
  homeworkForm: ""
};
