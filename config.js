/* The one place to set site-wide details.
   Leave CONTACT_EMAIL empty until the address exists: the contact line stays hidden. */
window.CLEWSCO = {
  CONTACT_EMAIL: "",
  // The Archive currently lives inside the church site; switch this once it has its own site again.
  ARCHIVE_URL: "https://tribbles69.github.io/Church-of-barbelo-/archive/",
};
document.addEventListener("DOMContentLoaded", () => {
  const c = window.CLEWSCO;
  document.querySelectorAll("[data-archive]").forEach(a => (a.href = c.ARCHIVE_URL));
  document.querySelectorAll("[data-contact]").forEach(el => {
    if (!c.CONTACT_EMAIL) { el.hidden = true; return; }
    const a = el.querySelector("a");
    if (a) { a.href = "mailto:" + c.CONTACT_EMAIL; a.textContent = c.CONTACT_EMAIL; }
  });
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
