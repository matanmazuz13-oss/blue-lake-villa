/* וילת האגם הכחול | אתר לדוגמה
   הטקסטים, חוות הדעת והתמונות מהמודעה של הווילה ב-Weekend */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  key: "blue-lake-villa",
  phone: "050-607-7278",   // המספר בכפתור הוואטסאפ של המודעה
  wa: "972506077278",
  name: "וילת האגם הכחול",
  place: "עין אל אסד",      // אין מיקום מדויק במודעה. כשיש: להוסיף lat ו-lng
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const S = (t) => [1352, 900, t];
const PHOTOS = {
  "balcony-hills": S("הנוף מהמרפסת"), "balcony-dusk": S("הכפר וההרים מהמרפסת"), "balcony-pair": S("מרפסת עם שתי כורסאות"), "arch": S("מרפסת עם קשת לבנים"),
  "lawn": S("המדשאה והגזיבו"), "gazebo-view": S("שולחן בגזיבו מול הנוף"), "gazebo": S("הגזיבו"), "garden-table": S("שולחן בחצר מול הנוף"), "long-table": S("שולחן ארוך בחצר"),
  "swing": S("נדנדה לבנה על הדשא"), "swing-side": S("הנדנדה בחצר"), "loungers": S("מיטות שיזוף"), "grill": S("עמדת המנגל"),
  "pool": S("הבריכה"), "pool-chairs": S("הבריכה והכיסאות"), "pool-roof": S("הבריכה והכדורסל"), "pool-long": S("הבריכה תחת הגג"),
  "terrace": S("המרפסת המקורה"), "terrace-view": S("הנוף מהמרפסת המקורה"), "terrace-sofa": S("פינת ישיבה במרפסת המקורה"), "football-table": S("כדורגל שולחן במרפסת"),
  "ping-pong": S("שולחן פינג פונג"), "ping-pong-yard": S("שולחן פינג פונג בחצר"),
  "fruit-view": S("מגש פירות מול הנוף"), "fruit": S("מגש פירות"), "fruit-village": S("מגש פירות וקינוחים מול הכפר"), "desserts": S("קינוחים אישיים"),
  "suite-blue": S("סוויטה עם יציאה למרפסת"), "suite-blue-side": S("סוויטה עם כיסוי מיטה כחול"), "suite-gold": S("סוויטה עם קיר עץ ושיש"), "suite-gold-wide": S("סוויטה עם מיטה זוגית ומיטת יחיד"), "suite-gold-tv": S("סוויטה עם טלוויזיה"),
  "single-bed": S("מיטת יחיד בסוויטה"), "single-wood": S("מיטת יחיד ליד קיר עץ"), "bunks": S("חדר הילדים"),
  "bath-sink": S("חדר רחצה"), "bath-window": S("חדר רחצה עם חלון"), "bath-shower": S("מקלחת"),
  "kitchen": S("המטבח ופינת האוכל"), "kitchen-side": S("המטבח"), "tv-corner": S("ספה וטלוויזיה"),
};

// המקומות שהמודעה מזכירה בנוף: [שם, מעלות מהצפון, ק"מ בקו אוויר, כיוון]
const PLACES = [
  ["צפת", 74, 9.6, "מזרח"], ["הכנרת", 127, 22.5, "דרום-מזרח"], ["הרי טבריה", 143, 20.7, "דרום-מזרח"],
  ["חיפה", 247, 41.4, "דרום-מערב"], ["כרמיאל", 256, 9.8, "מערב"], ["עכו", 267, 29.5, "מערב"],
];

// חדרים: [שם, טקסט מהמודעה, תמונות]
const ROOMS = [
  ["4 סוויטות", "בכל סוויטה מיטה זוגית ומרפסת. בשתיים יש מיטת יחיד נוספת, ובשתיים 2 מיטות יחיד נוספות.", ["suite-gold", "suite-blue", "suite-gold-wide", "suite-blue-side", "suite-gold-tv", "single-wood"]],
  ["המרפסות", "מרפסת בכל סוויטה.", ["arch", "balcony-pair", "balcony-hills", "balcony-dusk"]],
  ["חדר הילדים", "חדר שינה נוסף לילדים עם 2 מיטות קומתיים.", ["bunks"]],
  ["חדרי הרחצה", "חדר רחצה פרטי לכל סוויטה, עם שירותים ומקלחת, מגבות ותחליבי רחצה.", ["bath-window", "bath-sink", "bath-shower"]],
  ["המטבח", "מכונת אספרסו ופינת קפה, מקרר, כיריים, תנור, מיקרוגל, כלי אוכל, הגשה ובישול.", ["kitchen", "kitchen-side"]],
  ["פינות הישיבה", "מגוון פינות ישיבה מפוזרות בכל הווילה עם טלוויזיות חכמות המחוברות לערוצי כבלים.", ["tv-corner"]],
];

// חוות דעת: [שם, תאריך, כותרת, קטע כלשונו]
const REVIEWS = [
  ["בתיה כ.", "02.08.2026", "מקום פסטורלי לקבל השראה", "הנוף הנשקף ממרפסות הוילה הוא הרבה יותר מ180 מעלות של יופי אינסופי, מהכנרת לצמרות העצים והפרדסים, הרים הרים שנמתחים למלוא האופק בצבעים מרהיבים.... לרגע לא האמנתי שאני עדיין לא עליתי על מטוס..."],
  ["הילה ט.", "09.08.2026", "לא רצינו לחזור הבייתה :)", "ממליצה בחום על וילת האגם הכחול! היינו בה כל המשפחה המורחבת וכל כך נהנינו!. יש בה כל מה שצריך!!!"],
  ["נעמה ק.", "21.05.2026", "חופשה מדהימה במתחם מהמם!", "כבר כשהגענו נדהמנו מהנוף המרהיב ומרחיב הלב שנשקף מכל פינה. באמת שאין דברים כאלה."],
  ["נורית ד.", "09.08.2026", "מדהים!", "וילה מפוארת, מאובזרת היטב, גינה ענקית, בריכה נקייה, מקורה. הכול נקי, מארחת מקסימה שתמיד הייתה קשובה לצרכים שלנו."],
  ["אלינור", "08.06.2026", "אין עליכם בעולם!! תודה על הכל והשירות החם♥️", "אנשים מקסימים ואוהבים."],
];

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["balcony-dusk", "out"], ["suite-gold", "in"], ["pool", "out"], ["arch", "out"], ["lawn", "out"], ["suite-blue", "in"],
  ["gazebo-view", "out"], ["fruit-village", "out"], ["kitchen", "in"], ["long-table", "out"], ["balcony-hills", "out"], ["bath-window", "in"],
  ["pool-chairs", "out"], ["swing", "out"], ["suite-gold-wide", "in"], ["ping-pong", "out"], ["gazebo", "out"], ["bunks", "in"],
  ["pool-long", "out"], ["football-table", "out"], ["tv-corner", "in"], ["balcony-pair", "out"], ["fruit", "out"], ["suite-blue-side", "in"],
  ["garden-table", "out"], ["grill", "out"], ["bath-sink", "in"], ["loungers", "out"], ["terrace-view", "out"], ["single-wood", "in"],
  ["pool-roof", "out"], ["terrace-sofa", "out"], ["kitchen-side", "in"], ["desserts", "out"], ["ping-pong-yard", "out"], ["suite-gold-tv", "in"],
  ["terrace", "out"], ["swing-side", "out"], ["bath-shower", "in"], ["single-bed", "in"], ["fruit-view", "out"],
];
const GAL_TABS = [["all", "הכל"], ["out", "החצר והנוף"], ["in", "הסוויטות והבית"]];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
const WHERE = BIZ.lat ? `${BIZ.lat},${BIZ.lng}` : encodeURIComponent(BIZ.place);
$("#waze").href = `https://waze.com/ul?${BIZ.lat ? "ll" : "q"}=${WHERE}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${WHERE}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => imgs.forEach((im, i) => { im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); });
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change ----------
const frame = (box, onShow, enter = (im) => im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" })) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await enter(im, box).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; const s = $(".steps", box); if (s) s.hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
if ($(".revs")) $(".revs").innerHTML = REVIEWS.map(([n, d, h, t]) => `<article><h3>${esc(h)}</h3><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></article>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = BIZ.key + "-cookies-2";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));


// ---------- the brick arch: where the places are, seen from the house ----------
(() => {
  const X = 500, Y = 480, R1 = 372, R2 = 452, KM = 8.7, FROM = -20, N = 40, STEP = 220 / N;
  const at = (deg, r) => { const a = (deg * Math.PI) / 180; return [X + r * Math.cos(a), Y - r * Math.sin(a)].map((v) => +v.toFixed(1)); };
  const phi = (bearing) => 270 - bearing;                       // פנים דרומה: מזרח משמאל, מערב מימין
  const TONE = ["#d9b79a", "#cfa687", "#c4946f", "#dcc0a6", "#bd8763", "#d2ab8c", "#e2cab3"];
  let bricks = "";
  for (let i = 0; i < N; i++) {
    const a = FROM + i * STEP + .35, b = a + STEP - .7, p = [at(a, R1), at(a, R2), at(b, R2), at(b, R1)];
    bricks += `<path data-a="${a}" data-b="${b}" fill="${TONE[(i * 5 + (i % 3)) % 7]}" d="M${p[0]}L${p[1]}A${R2} ${R2} 0 0 0 ${p[2]}L${p[3]}A${R1} ${R1} 0 0 1 ${p[0]}Z"/>`;
  }
  const [l, r] = [at(200, R1), at(-20, R1)], base = l[1];
  const rings = [10, 20, 30, 40].map((k) => `<circle cx="${X}" cy="${Y}" r="${k * KM}"/>${k < 40 ? `<text x="${X}" y="${Y - k * KM - 8}">${k} ק"מ</text>` : ""}`).join("");
  const LB = { "צפת": [-20, 14, "s"], "הכנרת": [-20, 12, "s"], "הרי טבריה": [4, -22, "m"], "חיפה": [-4, -22, "m"], "כרמיאל": [6, -22, "m"], "עכו": [0, 46, "m"] };
  const dots = PLACES.map(([n, b, k], i) => { const [x, y] = at(phi(b), k * KM), [dx, dy, an] = LB[n]; return `<g class="pl" data-i="${i}"><circle class="hit" cx="${x}" cy="${y}" r="34"/><circle class="d" cx="${x}" cy="${y}" r="9"/><text class="${an}" x="${x + dx}" y="${y + dy}">${n.replace("הרי ", "")}</text></g>`; }).join("");
  const box = $(".dial"), list = $(".places");
  box.innerHTML = `<svg viewBox="30 10 940 ${(at(-20, R2)[1] + 6).toFixed(0)}" role="img" aria-label="מפה בצורת קשת: צפת במזרח, הכנרת וטבריה בדרום-מזרח, חיפה בדרום-מערב, כרמיאל ועכו במערב">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fbcec"/><stop offset=".62" stop-color="#dfe6f7"/><stop offset="1" stop-color="#f6ddcf"/></linearGradient><clipPath id="in"><path d="M${l}A${R1} ${R1} 0 1 1 ${r}Z"/></clipPath></defs>
    <path fill="url(#sky)" d="M${l}A${R1} ${R1} 0 1 1 ${r}Z"/>
    <g class="rings" clip-path="url(#in)">${rings}</g>
    <g class="bricks">${bricks}</g>
    <g class="card"><text x="${X}" y="${Y - R1 + 40}">דרום</text><text x="${X - R1 + 14}" y="${Y - 60}" class="e">מזרח</text><text x="${X + R1 - 14}" y="${Y + 66}" class="w">מערב</text></g>
    <line class="ray" x1="${X}" y1="${Y}" x2="${X}" y2="${Y}"/>
    <g class="home"><circle cx="${X}" cy="${Y}" r="25"/><path d="M${X - 13} ${Y + 1}L${X} ${Y - 11}L${X + 13} ${Y + 1}M${X - 9} ${Y - 2}V${Y + 11}H${X + 9}V${Y - 2}"/><text x="${X}" y="${Y + 62}">הווילה</text></g>
    ${dots}</svg>`;
  list.innerHTML = PLACES.map(([n, , k, d], i) => `<button type="button" data-i="${i}" aria-pressed="false"><b>${n}</b><span>${d}</span><span>כ-${Math.round(k)} ק"מ</span></button>`).join("");
  const ray = $(".ray", box), paths = $$(".bricks path", box); let now = -1;
  const pick = (i) => {
    if (i === now) return; now = i;
    const f = phi(PLACES[i][1]), [x, y] = at(f, R1);
    ray.setAttribute("x2", x); ray.setAttribute("y2", y);
    if (!reduce) ray.animate([{ strokeDashoffset: R1 }, { strokeDashoffset: 0 }], { duration: 480, easing: "cubic-bezier(.22,.61,.36,1)" });
    paths.forEach((p) => p.classList.toggle("on", f >= +p.dataset.a - .4 && f < +p.dataset.b + .3));
    $$(".pl", box).forEach((g) => g.classList.toggle("on", +g.dataset.i === i));
    $$("button", list).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.i === i));
  };
  list.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) pick(+b.dataset.i); });
  box.addEventListener("click", (e) => { const g = e.target.closest(".pl"); if (g) pick(+g.dataset.i); });
  if (matchMedia("(hover:hover)").matches) { list.addEventListener("mouseover", (e) => { const b = e.target.closest("button"); if (b) pick(+b.dataset.i); }); box.addEventListener("mouseover", (e) => { const g = e.target.closest(".pl"); if (g) pick(+g.dataset.i); }); }
  pick(1);
})();

// ---------- the rooms ----------
(() => {
  const set = frame($(".su-pic"), () => {}), box = $(".su-list");
  box.innerHTML = ROOMS.map(([t, x], i) => `<div class="su"><button type="button" aria-expanded="false" aria-controls="su${i}">${t}</button><div class="su-x" id="su${i}"><p>${x}</p></div></div>`).join("");
  const rows = $$(".su", box);
  const open = (i) => { rows.forEach((r, j) => { r.classList.toggle("on", i === j); $("button", r).setAttribute("aria-expanded", i === j); $(".su-x", r).inert = i !== j; }); set(ROOMS[i][2]); };
  rows.forEach((r, i) => ($("button", r).onclick = () => { if (!r.classList.contains("on")) open(i); }));
  open(0);
})();
