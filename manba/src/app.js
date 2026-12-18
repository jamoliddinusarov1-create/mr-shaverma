// Mr. Shaverma — brauzerdagi yagona skript (menyu HTML'da tayyor, bu faqat jonlantiradi)
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Menyu tablari — kartochkalarni yashirish/ko'rsatish
  const tabs = $("#tabs");
  tabs.addEventListener("click", e => {
    const b = e.target.closest(".tab"); if (!b) return;
    const f = b.dataset.f;
    $$(".tab", tabs).forEach(t => t.classList.toggle("active", t === b));
    $$("#grid .item").forEach((it, i) => {
      const show = f === "all" || it.dataset.cat === f;
      it.hidden = !show;
      if (show) { it.style.animation = "none"; it.offsetWidth; it.style.animation = ""; it.style.animationDelay = (i % 8) * 40 + "ms"; }
    });
  });

  // Ochiq / yopiq — Toshkent vaqti (UTC+5), 11:00–03:00
  const h = (new Date().getUTCHours() + 5) % 24, m = new Date().getUTCMinutes();
  const st = $("#status"), tx = $("#statusText");
  if (h >= 11 || h < 3) tx.textContent = (h < 3 || h >= 23) ? "Hozir ochiq · tungi 03:00 gacha" : "Hozir ochiq · 03:00 gacha";
  else { st.classList.add("closed"); const left = (11 - h) * 60 - m; tx.textContent = `Hozir yopiq · ${Math.floor(left / 60)} soat ${left % 60} daqiqadan keyin ochilamiz`; }

  // Yuqori panel soyasi
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });

  // Bo'limlar paydo bo'lishi + xaritani faqat yaqinlashganda yuklash
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; io.unobserve(el);
    if (el.tagName === "IFRAME") { el.onload = () => el.classList.add("on"); el.src = el.dataset.src; }
    else el.classList.add("in");
  }), { rootMargin: "0px 0px 300px 0px", threshold: 0.01 });
  $$(".reveal").forEach(el => io.observe(el));
  const map = $(".map iframe"); if (map) io.observe(map);
})();
