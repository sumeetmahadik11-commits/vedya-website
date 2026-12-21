/* VEDYA Science Detectives: batch timings and settings shown on the student dashboard.
   To change anything, edit only the text between the quote marks (or the numbers) and save.
   start : first class date as YYYY-MM-DD, e.g. "2027-01-05". Leave "" until the date is fixed
           (while it is empty, enrolled students can open all 15 days).
   time  : class time as students should read it, e.g. "6:00 PM to 7:00 PM"
   days  : class days, 1 = Monday ... 6 = Saturday, 0 = Sunday
   join  : the live class link (Google Meet, Zoom, etc.) */
window.SD_SCHEDULE = {
  c6: { batch: "Science Detectives · Class 6", start: "", time: "", days: [1,2,3,4,5,6], join: "" },
  c7: { batch: "Science Detectives · Class 7", start: "", time: "", days: [1,2,3,4,5,6], join: "" },
  c8: { batch: "Science Detectives · Class 8", start: "", time: "", days: [1,2,3,4,5,6], join: "" },
  c9: { batch: "Science Detectives · Class 9", start: "", time: "", days: [1,2,3,4,5,6], join: "" }
};
/* freeDays    : days a student can open before VEDYA marks them as enrolled (free trial)
   whatsapp    : VEDYA WhatsApp number (country code + number, no + sign)
   fullCourse  : where the "See full courses" buttons go
   homeworkForm: paste the Google Form link for homework photos, e.g. "https://forms.gle/AbC123xyz".
                 Leave it "" and students see "Upload opens soon". */
window.SD_CONFIG = {
  freeDays: 2,
  whatsapp: "918010996985",
  fullCourse: "../index.html#courses",
  homeworkForm: ""
};
