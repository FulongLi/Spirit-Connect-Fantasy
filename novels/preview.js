(() => {
  let lang = new URLSearchParams(location.search).get("lang");
  try {
    lang ||= localStorage.getItem("spiritConnectLang");
    if (localStorage.getItem("spiritConnectTheme") === "day") document.body.dataset.theme = "day";
  } catch {}
  if (lang !== "en") return;
  document.documentElement.lang = "en";
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset.en);
  document.title = document.querySelector("h1").textContent + " | Spirit Connect Fantasy";
  const image = document.querySelector("main img");
  image.src = image.src.replace("_cn.jpg", "_en.jpg");
})();
