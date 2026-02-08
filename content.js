const DM_URL = "https://www.instagram.com/direct/inbox/";

setInterval(() => {
  if (
    window.location.href.startsWith("https://www.instagram.com/") &&
    !window.location.href.includes("/direct")
  ) {
    window.location.href = DM_URL;
  }
}, 1000);
