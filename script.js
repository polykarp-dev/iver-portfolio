const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

$("#year").textContent = new Date().getFullYear();

/* Video thumbnails */
$$(".clip").forEach((c) => {
  $("img", c).src = `https://i.ytimg.com/vi/${c.dataset.yt}/hqdefault.jpg`;
});

/* Viewer for videos and screenshots */
const viewer = $("#viewer"), body = $("#vBody"), frame = $("#vFrame"), img = $("#vImg"), title = $("#vTitle");

function show({ video, image, label, vertical }) {
  body.classList.toggle("vertical", !!vertical);
  body.classList.toggle("image", !!image);
  title.textContent = label;
  frame.src = video ? `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0` : "";
  img.src = image || "";
  img.alt = image ? label : "";
  viewer.showModal();
}

$$(".clip").forEach((c) =>
  c.addEventListener("click", () => show({ video: c.dataset.yt, label: c.dataset.title, vertical: c.dataset.v === "1" }))
);
$$(".shot").forEach((s) =>
  s.addEventListener("click", () => show({ image: $("img", s).src, label: $("img", s).alt }))
);

$("#vClose").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("close", () => { frame.src = ""; img.removeAttribute("src"); });
