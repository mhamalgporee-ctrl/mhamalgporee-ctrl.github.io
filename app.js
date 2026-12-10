"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const setText = (s, t) => { const e = $(s); if (e) e.textContent = t; };

let toastTimer;
function showToast(m) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = m;
  t.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("visible"), 3600);
}

const menuToggle = $("#menuToggle"), navPills = $("#navPills");
function closeMenu() { navPills.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }
menuToggle.addEventListener("click", () => {
  const o = navPills.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(o));
});
$$("#navPills a").forEach((l) => l.addEventListener("click", closeMenu));
addEventListener("resize", () => { if (innerWidth > 780) closeMenu(); });

const surahSelect = $("#surahSelect"), quranAudio = $("#quranAudio"), quranAudioWrap = $("#quranAudioWrap"), quranNowPlaying = $("#quranNowPlaying");
const reciterSlug = "abdul_basit_murattal";
const surahNames = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
surahNames.forEach((n, i) => {
  const o = document.createElement("option");
  o.value = i + 1;
  o.textContent = `${i + 1}. ${n}`;
  surahSelect.append(o);
});
surahSelect.addEventListener("change", () => {
  const num = Number(surahSelect.value);
  if (!num) { quranAudioWrap.classList.remove("active"); return; }
  quranAudio.src = `https://download.quranicaudio.com/quran/${reciterSlug}/${String(num).padStart(3, "0")}.mp3`;
  quranNowPlaying.textContent = `سورة ${surahNames[num - 1]} — بصوت الشيخ عبد الباسط عبد الصمد`;
  quranAudioWrap.classList.add("active");
  quranAudio.play().catch(() => {});
});

(function () {
  const v = "?d=" + new Date().toISOString().slice(0, 10);
  $("#dailyLink").href = "daily.pdf" + v;
  if (innerWidth > 800) {
    const f = $("#dailyFrame");
    f.src = "daily.pdf" + v;
    f.style.display = "block";
  }
  fetch("daily.pdf" + v, { method: "HEAD" })
    .then((r) => {
      const d = r.headers.get("last-modified");
      if (d) setText("#dailyDate", "آخر تحديث: " + new Date(d).toLocaleDateString("ar-IQ", { day: "numeric", month: "long", year: "numeric" }));
    })
    .catch(() => {});
})();

const SECTIONS = [
  {
    featured: true,
    icon: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
    title: "المكتبة والمؤلفات",
    desc: "تصفّح الكتب والدواوين والروايات والمؤلفات المنشورة.",
    href: "book.html",
    cta: "تصفّح المؤلفات ←",
    search: "الكتب المؤلفات كتاب الرجل المرأة عشرة العمر بلاد الرافدين ديوان شعر قصائد book",
    extraHtml: `
      <div class="covers-strip" id="coversStrip" hidden></div>
      <p class="swipe-hint" id="swipeHint" hidden>← اسحب لمزيد من الكتب</p>
      <div class="poem-box books-poem">
        <h2 class="poem-title">الشَّرقَاط</h2>
        <div class="verse"><span>أَبكِي عَلَى عَهدٍ مَضَى وَهُوَ مُزهِرٌ</span><span>وَأَندُبُ مَجدًا كَانَ لِلدَّهرِ مَطلَعَا</span></div>
        <div class="verse"><span>زَمَانٌ بِهِ كَانَت شِيَمٌ وَفَضَائِلٌ</span><span>تُضِيءُ دُرُوبَ المَجدِ نُورًا مُشَعشِعَا</span></div>
        <div class="verse"><span>وَتَبقَى لَنَا فِي كُلِّ حِينٍ بَقِيَّةٌ</span><span>تُحيِي بِذِكرِ الطِّيبِ قَلبًا وَمَسمَعَا</span></div>
        <div class="poem-sign">مُحَمَّد عَلِيّ أَحمَد الحَطَّاب الجَبُورِيّ</div>
      </div>`
  },
  { icon: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>', title: "الشرقاط", desc: "نبذة عن الشرقاط: تاريخها وملامحها وموروثها الثقافي والاجتماعي.", href: "shirqat.html", cta: "اقرأ عن الشرقاط ←", search: "الشرقاط المدينة العراق تاريخ تراث shirqat" },
  { icon: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h12M6 10h12"/>', title: "سيرة بعض علماء الدين في الشرقاط", desc: "سِيَر عطرة وأعلام، وتوثيق لتاريخ علماء الشرقاط الأجلّاء رحمهم الله.", href: "scholars.html", cta: "تصفّح سِيَر العلماء ←", search: "علماء الشرقاط رحمهم الله ملا مرعي هايس الفقه الدين ulama scholars" },
  { icon: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>', title: "المقالات والمدونة", desc: "مقالات وتدوينات ثقافية جديدة على المدونة.", href: "https://baramjak2.wordpress.com", external: true, cta: "اضغط هنا لمعاينة المدونة ←", search: "مقالات وبرامج مدونة ووردبريس wordpress تدوينات" },
  { icon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', title: "تألم قلبي", desc: "أبيات ودعاء من المدونة.", href: "https://baramjak2.wordpress.com/2026/12/03/%d8%aa%d8%a3%d9%84%d9%85-%d9%82%d9%84%d8%a8%d9%8a/", external: true, cta: "اقرأ القصيدة ←", search: "تألم قلبي قصيدة دعاء مدونة ووردبريس" },
  { icon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', title: "الجد عگاب رحمه الله", desc: "نافذة على الذاكرة العائلية وسيرة الأجداد، بما فيها من مواقف ودروس.", href: "okab.html", cta: "اقرأ سيرة الجد ←", search: "الجد عقاب عگاب اوكاب okab الأجداد العائلة" },
  { icon: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.5a3 3 0 0 1 0 5.5M18 14.5c1.8.8 3 2.6 3 5.5"/>', title: "قصص رجال طيّبي الذكر", desc: "حكايات وسِيَر محلية تستحق أن تبقى في الذاكرة وتتناقلها الأجيال.", href: "shelash.html", cta: "اقرأ القصص ←", search: "الشيخ شلاش رحمه الله shelash قصة تاريخ سيرة" },
  { icon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', title: "الأذكار والأدعية", desc: "أذكار يومية وأدعية مأثورة.", href: "duaa.html", cta: "افتح الأذكار ←", search: "الأذكار والأدعية duaa" },
  { icon: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>', title: "شاهد القنوات الرياضية", desc: "تابع القنوات الرياضية والأفلام والمسلسلات والمحتوى المرئي.", href: "tv.html", cta: "شاهد القنوات ←", search: "التلفزيون بث مباشر قناة فيديو يوتيوب رياضة افلام مسلسلات tv" },
  { icon: '<path d="M8 5v14l11-7z"/>', title: "القناة المرئية", desc: "شاهد الفيديوهات المنشورة على قناة الشرقاط الثقافي من مكان واحد.", modal: "videoModal", cta: "شاهد الفيديوهات ←", search: "القناة المرئية فيديو يوتيوب youtube قناة الشرقاط الثقافي" },
  { icon: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>', title: "قسم التطبيقات", desc: "تصفّح التطبيقات وبرامج الكمبيوتر وأدوات الذكاء الاصطناعي.", href: "apps.html", cta: "تصفّح التطبيقات ←", search: "التطبيقات برامج الكمبيوتر الذكاء الاصطناعي apps" },
  { icon: '<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/>', title: "صور دينية", desc: "مجموعة من الصور والبطاقات الدينية والأذكار — حمّلها أو شاركها.", modal: "religiousModal", cta: "افتح الصور الدينية ←", search: "صور دينية اسلامية خلفيات اذكار ادعية religious" },
  { icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', title: "معرض الصور", desc: "صور ولقطات وتاريخ مصوَّر من مدينة الشرقاط.", modal: "galleryModal", cta: "افتح المعرض ←", search: "معرض الصور صور فوتوغرافية gallery photos ذاكرة" }
];

const contentGrid = $("#contentGrid");
contentGrid.innerHTML = SECTIONS.map((s) => {
  const action = s.modal
    ? `<button class="text-link" type="button" data-open="${s.modal}">${s.cta}</button>`
    : `<a class="text-link" href="${s.href}"${s.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${s.cta}</a>`;
  return `
    <article class="card${s.featured ? " card-featured" : ""}" data-search="${s.search}">
      <div class="card-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${s.icon}</svg></div>
      <h3>${s.title}</h3>
      ${s.extraHtml || ""}
      <p>${s.desc}</p>
      ${action}
    </article>`;
}).join("");

function normalizeText(v) {
  return String(v || "").normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u06d6-\u06ed]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase().trim();
}
const searchInput = $("#siteSearch"), cards = $$(".card"), cardIndex = cards.map((c) => normalizeText(c.textContent + " " + (c.dataset.search || "")));
searchInput.addEventListener("input", () => {
  const q = normalizeText(searchInput.value);
  let vis = 0;
  cards.forEach((c, i) => {
    const ok = !q || cardIndex[i].includes(q);
    c.hidden = !ok;
    if (ok) vis++;
  });
  $("#noResults").style.display = vis ? "none" : "block";
  setText("#searchStatus", q ? `النتائج: ${vis} من ${cards.length}` : "");
});

const CONFIG = { githubUser: "mhamalgporee-ctrl", githubRepo: "mhamalgporee-ctrl.github.io", photosFolder: "photos", religiousFolder: "religious", coversFolder: "covers", whatsapp: "9647835025407", cacheMinutes: 60, newCoverIndex: 0 };
let openModals = [], previousFocus = null;

function openModal(id) {
  const m = document.getElementById(id);
  if (!m || !m.hidden) return;
  if (!openModals.length) previousFocus = document.activeElement;
  m.hidden = false;
  openModals.push(m);
  history.pushState({ modal: id, depth: openModals.length }, "", "#" + id);
  document.body.classList.add("modal-open");
  if (id === "videoModal") { const f = $("#youtubeFrame"); if (!f.getAttribute("src")) f.src = f.dataset.src; }
  if (id === "galleryModal") { m.querySelector(".modal-panel").scrollTop = 0; loadGallery(); }
  if (id === "religiousModal") { m.querySelector(".modal-panel").scrollTop = 0; loadReligious(); }
  $("[data-close]", m)?.focus();
}

function hideModal(m) {
  if (!m || m.hidden) return;
  if (m.id === "videoModal") $("#youtubeFrame").removeAttribute("src");
  if (m.id === "lightboxModal") $("#lightboxImage").removeAttribute("src");
  m.hidden = true;
  openModals = openModals.filter((x) => x !== m);
  if (!openModals.length) { document.body.classList.remove("modal-open"); previousFocus?.focus?.(); }
}

function closeModal(m) {
  const top = openModals[openModals.length - 1], depth = history.state && history.state.depth;
  if (top === m && depth === openModals.length) history.back();
  else hideModal(m);
}

addEventListener("popstate", () => {
  const depth = (history.state && history.state.depth) || 0;
  while (openModals.length > depth) hideModal(openModals[openModals.length - 1]);
});
if (/Modal$/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);

$$("[data-open]").forEach((t) => t.addEventListener("click", (e) => { e.preventDefault(); openModal(t.dataset.open); closeMenu(); }));
$$(".modal").forEach((m) => {
  $$("[data-close]", m).forEach((b) => b.addEventListener("click", () => closeModal(m)));
  m.addEventListener("click", (e) => { if (e.target === m) closeModal(m); });
});
document.addEventListener("keydown", (e) => {
  const top = openModals[openModals.length - 1];
  if (top && e.key === "Escape") closeModal(top);
});

async function fetchFromJsDelivr(folder) {
  const url = `https://data.jsdelivr.com/v1/packages/gh/${CONFIG.githubUser}/${CONFIG.githubRepo}@main?structure=flat`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`تعذّر تحميل الملفات (HTTP ${r.status}).`);
  const d = await r.json(), prefix = "/" + folder + "/";
  return (d.files || []).filter((f) => f.name && f.name.startsWith(prefix) && !f.name.slice(prefix.length).includes("/")).map((f) => {
    const n = f.name.slice(prefix.length);
    return { name: n, download_url: folder + "/" + encodeURIComponent(n) };
  });
}

async function fetchViaApi(folder) {
  const key = "gh:" + folder;
  try { const c = JSON.parse(sessionStorage.getItem(key)); if (c && Date.now() - c.t < CONFIG.cacheMinutes * 60000) return c.d; } catch {}
  const url = `https://api.github.com/repos/${CONFIG.githubUser}/${CONFIG.githubRepo}/contents/${encodeURIComponent(folder)}`;
  const r = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!r.ok) throw new Error(`تعذّر تحميل الملفات (HTTP ${r.status}).`);
  const d = await r.json(), files = d.filter((i) => i && i.type === "file" && i.download_url).map((i) => ({ name: i.name, download_url: i.download_url }));
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: files })); } catch {}
  return files;
}

async function fetchGitHubFiles(folder) {
  try { return await fetchViaApi(folder); } catch (e) {
    try { const files = await fetchFromJsDelivr(folder); if (files.length) return files; } catch {}
    throw e;
  }
}

const naturalArabicSort = (a, b) => a.name.localeCompare(b.name, "ar", { numeric: true, sensitivity: "base" });
const cleanName = (n) => n.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
const isImage = (f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f.name);

function createBookMockup(src, alt, lazy = true) {
  const wrap = document.createElement("div");
  wrap.className = "book-mockup";
  const img = document.createElement("img");
  img.src = src; img.alt = alt;
  if (lazy) { img.loading = "lazy"; img.decoding = "async"; }
  wrap.append(img);
  return wrap;
}

let curShare = null, pendingImg = null;
const inFB = /FBAN|FBAV|FB_IAB|Instagram|Messenger/i.test(navigator.userAgent);
$("#fbNote").hidden = !inFB;
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const isAndroid = /Android/i.test(navigator.userAgent);
const SITE = location.origin + location.pathname;

function setShare(url, name, file) {
  curShare = url ? { url: new URL(url, location.href).href, name, link: SITE + "?r=" + encodeURIComponent(file || "") } : null;
  $("#shareBar").hidden = !curShare;
  $("#shareHint").hidden = !curShare || !inFB;
  $("#shBtn").hidden = !navigator.share;
  $("#waBtn").hidden = !isMobile;
  $("#msBtn").hidden = !isMobile;
}

async function getBlob() { const r = await fetch(curShare.url); if (!r.ok) throw new Error("fetch"); return r.blob(); }
const extOf = (b) => (b.type.split("/")[1] || "jpg").replace("jpeg", "jpg");

function openExternal() {
  if (!curShare) return;
  if (isAndroid) {
    const u = new URL(curShare.link);
    location.href = "intent://" + u.host + u.pathname + u.search + "#Intent;scheme=https;S.browser_fallback_url=" + encodeURIComponent(curShare.link) + ";end";
  } else { copyLink(); showToast("افتح قائمة المتصفح واختر «فتح في Safari»"); }
}

$("#extBtn").addEventListener("click", openExternal);
$("#dlBtn").addEventListener("click", async () => {
  if (!curShare) return;
  if (inFB) return openExternal();
  try {
    const b = await getBlob(), a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = (curShare.name || "image") + "." + extOf(b);
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    showToast("جارٍ التحميل…");
  } catch { showToast("اضغط مطوّلًا على الصورة واختر «حفظ الصورة»"); }
});
$("#shBtn").addEventListener("click", async () => {
  if (!curShare) return;
  const text = curShare.name + " — الشرقاط الثقافي الأول\n" + curShare.link;
  try {
    const b = await getBlob(), file = new File([b], "image." + extOf(b), { type: b.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.share({ title: curShare.name, text: curShare.name, url: curShare.link }); }
  catch (e) { if (!e || e.name !== "AbortError") copyLink(); }
});
$("#waBtn").addEventListener("click", () => { if (curShare) location.href = "whatsapp://send?text=" + encodeURIComponent(curShare.name + "\n" + curShare.link); });
$("#msBtn").addEventListener("click", () => { if (curShare) location.href = "fb-messenger://share/?link=" + encodeURIComponent(curShare.link); });

async function copyLink() {
  const t = curShare.link;
  try { await navigator.clipboard.writeText(t); showToast("تم نسخ الرابط"); return; } catch {}
  showToast(t);
}
$("#cpBtn").addEventListener("click", () => curShare && copyLink());

async function renderPhotoModal({ force, loadedFlag, setLoaded, folder, gridSel, statusSel, emptyMsg, countPrefix, withShare }) {
  if (loadedFlag && !force) return;
  const grid = $(gridSel);
  setText(statusSel, "جارٍ عرض الصور…");
  grid.replaceChildren();
  try {
    const photos = (await fetchGitHubFiles(folder)).filter(isImage).sort(naturalArabicSort);
    if (!photos.length) return setText(statusSel, emptyMsg);
    setText(statusSel, countPrefix.replace("{n}", photos.length));
    const frag = document.createDocumentFragment();
    photos.forEach((photo) => {
      const name = cleanName(photo.name), b = document.createElement("button");
      b.type = "button"; b.className = "gallery-item";
      if (withShare) b.dataset.file = photo.name;
      b.append(createBookMockup(photo.download_url, name));
      b.addEventListener("click", () => {
        $("#lightboxImage").src = photo.download_url;
        $("#lightboxImage").alt = name;
        setText("#lightboxTitle", name || "عرض الصورة");
        setShare(withShare ? photo.download_url : null, name, photo.name);
        openModal("lightboxModal");
      });
      frag.append(b);
    });
    grid.append(frag);
    setLoaded(true);
    if (withShare && pendingImg) {
      const t = $$("#religiousGrid .gallery-item").find((x) => x.dataset.file === pendingImg);
      pendingImg = null;
      t && t.click();
    }
  } catch (e) { setText(statusSel, e.message || "تعذّر عرض الصور."); }
}

let religiousLoaded = false, galleryLoaded = false;
const loadReligious = (f = false) => renderPhotoModal({ force: f, loadedFlag: religiousLoaded, setLoaded: (v) => (religiousLoaded = v), folder: CONFIG.religiousFolder, gridSel: "#religiousGrid", statusSel: "#religiousStatus", emptyMsg: "لا توجد صور داخل مجلد religious بعد.", countPrefix: "عدد الصور: {n}. اضغط على أي صورة لتكبيرها وتحميلها.", withShare: true });
const loadGallery = (f = false) => renderPhotoModal({ force: f, loadedFlag: galleryLoaded, setLoaded: (v) => (galleryLoaded = v), folder: CONFIG.photosFolder, gridSel: "#galleryGrid", statusSel: "#galleryStatus", emptyMsg: "لا توجد صور مدعومة داخل مجلد photos.", countPrefix: "عدد الصور: {n}. اضغط على أي صورة لتكبيرها.", withShare: false });
$("#retryReligious").addEventListener("click", () => loadReligious(true));
$("#retryGallery").addEventListener("click", () => loadGallery(true));

async function loadCovers() {
  const strip = $("#coversStrip");
  if (!strip) return;
  try {
    const covers = (await fetchGitHubFiles(CONFIG.coversFolder)).filter(isImage).sort(naturalArabicSort);
    if (!covers.length) return;
    covers.forEach((cover, idx) => {
      const name = cleanName(cover.name), a = document.createElement("a");
      a.href = "book.html"; a.title = name;
      a.append(createBookMockup(cover.download_url, name));
      if (idx === CONFIG.newCoverIndex) {
        const b = document.createElement("span");
        b.className = "new-badge"; b.textContent = "جديد";
        a.append(b);
      }
      strip.append(a);
    });
    strip.hidden = false;
    if (covers.length > 1) $("#swipeHint").hidden = false;
  } catch {}
}
loadCovers();

if (CONFIG.whatsapp) {
  const waf = $("#waFooter");
  waf.href = `https://wa.me/${CONFIG.whatsapp}?text=` + encodeURIComponent("السلام عليكم، أود إرسال ملاحظة عبر موقع الشرقاط الثقافي الأول.");
  waf.hidden = false;
}

const pledgeBook = $("#pledgeBook"), bookBtn = $("#bookLink");
const syncPledge = () => bookBtn.setAttribute("aria-disabled", String(!pledgeBook.checked));
pledgeBook.addEventListener("change", syncPledge);
syncPledge();
bookBtn.addEventListener("click", (e) => { if (!pledgeBook.checked) { e.preventDefault(); showToast("يرجى تحديد خانة التعهّد أولًا."); } });

const backToTop = $("#backToTop");
addEventListener("scroll", () => backToTop.classList.toggle("visible", scrollY > 450), { passive: true });
backToTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
setText("#year", new Date().getFullYear());

(function () {
  const text = "الشرقاط الثقافي الأول — الثقافة والتراث والذاكرة من الشرقاط إلى العالم", url = SITE, sh = $("#siteShareBtn");
  sh.hidden = !navigator.share;
  sh.addEventListener("click", async () => {
    try { await navigator.share({ title: "الشرقاط الثقافي الأول", text, url }); }
    catch (e) { if (!e || e.name !== "AbortError") copy(); }
  });
  $("#siteWa").hidden = !isMobile; $("#siteMs").hidden = !isMobile;
  $("#siteWa").addEventListener("click", () => { location.href = "whatsapp://send?text=" + encodeURIComponent(text + "\n" + url); });
  $("#siteMs").addEventListener("click", () => { location.href = "fb-messenger://share/?link=" + encodeURIComponent(url); });
  async function copy() { try { await navigator.clipboard.writeText(url); showToast("تم نسخ رابط الموقع"); return; } catch {} showToast(url); }
  $("#siteCp").addEventListener("click", copy);
})();

(function () {
  const r = new URLSearchParams(location.search).get("r");
  if (!r) return;
  pendingImg = r;
  history.replaceState(null, "", location.pathname);
  openModal("religiousModal");
})();

if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
