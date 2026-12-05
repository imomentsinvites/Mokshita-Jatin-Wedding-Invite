export function openGoogleCalendar() {
  const title = encodeURIComponent("Wedding of Mokshita & Jatin");
  const dates = "20270124T130000Z/20270124T183000Z";
  const details = encodeURIComponent("Wedding celebrations of Mokshita & Jatin.");
  const location = encodeURIComponent("Wedding venue to be announced");
  window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`, "_blank", "noopener,noreferrer");
}

export function downloadIcsFile() {
  const icsData = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mokshita & Jatin Wedding//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:wedding-mokshita-jatin-20270124@wedding.com", "DTSTAMP:20261103T000000Z", "DTSTART:20270124T130000Z", "DTEND:20270124T183000Z",
    "SUMMARY:Wedding of Mokshita & Jatin", "DESCRIPTION:Wedding celebrations of Mokshita & Jatin.", "LOCATION:Wedding venue to be announced", "STATUS:CONFIRMED", "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Mokshita_Jatin_Wedding.ics";
  document.body.appendChild(link); link.click(); document.body.removeChild(link);
}
