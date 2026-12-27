const services = [
  { id: "enrollment", icon: "bi-file-earmark-check-fill", free: true,
    ar: ["إصدار شهادة قيد", "شهادة رسمية تثبت التحاقك بالجامعة للفصل الحالي.", "فوري", "مجانية"],
    en: ["Enrollment Certificate", "Official letter confirming your current enrollment.", "Instant", "Free"] },
  { id: "transcript", icon: "bi-journal-bookmark-fill", free: false,
    ar: ["كشف علامات رسمي", "نسخة رسمية مصدقة من سجلك الأكاديمي.", "15 – 30 دقيقة", "3.00 د.أ"],
    en: ["Official Transcript", "Certified copy of your academic record and GPA.", "15 – 30 mins", "3.00 JOD"] },
  { id: "clearance", icon: "bi-shield-check", free: false,
    ar: ["طلب براءة ذمة / تأجيل", "تقديم طلب براءة ذمة أو تأجيل الفصل الدراسي.", "1 – 2 يوم عمل", "حسب الإجراء"],
    en: ["Clearance / Deferral", "Submit a clearance or semester deferral request.", "1 – 2 days", "Varies"] },
  { id: "fees", icon: "bi-wallet2", free: true,
    ar: ["الاستعلام عن الرسوم والمنح", "عرض الرصيد المالي وحالة المنح أو الإعفاءات.", "فوري", "مجانية"],
    en: ["Fees & Scholarships", "View balance, payments, and scholarship status.", "Instant", "Free"] },
  { id: "advising", icon: "bi-calendar2-check-fill", free: true,
    ar: ["حجز موعد مع الإرشاد الأكاديمي", "احجز موعداً سريعاً مع مرشدك الأكاديمي.", "تأكيد فوري", "مجانية"],
    en: ["Academic Advising", "Book a session with your academic advisor.", "Instant", "Free"] }
];

const dict = {
  ar: {
    title: "بوابة خدمات الطلاب الذكية | جامعة جدارا", brand: "جامعة جدارا", sub: "منصة خدمات الطلاب الذكية",
    home: "الرئيسية", svcNav: "الخدمات", back: "رجوع", change: "تغيير", edit: "تعديل", copy: "نسخ",
    steps: ["اختيار الخدمة", "التحقق", "المراجعة", "تم الإرسال"],
    stepOf: (n) => `الخطوة ${n} من 4`,
    desc: "أنجز طلباتك الجامعية بخطوات بسيطة وسريعة، دون انتظار في الطوابير.",
    start: "ابدأ الخدمة", p1: "إنجاز فوري خلال دقيقة", p2: "تحقق آمن بالرقم الجامعي", p3: "مصممة للمس السريع",
    svcTitle: "كيف يمكننا مساعدتك اليوم؟", svcSub: "اضغط على الخدمة المطلوبة للمتابعة",
    selSvc: "الخدمة المختارة", vTitle: "أدخل بياناتك", vSub: "أدخل اسمك ورقمك الجامعي المكون من 9 أرقام",
    nameLbl: "الاسم الكامل", idLbl: "الرقم الجامعي", delLbl: "طريقة الاستلام",
    printOpt: "طباعة فورية", emailOpt: "إرسال للبريد الجامعي", next: "متابعة",
    rTitle: "مراجعة وتأكيد الطلب", rSub: "راجع بياناتك قبل تأكيد الطلب",
    cOrder: "تفاصيل الطلب", cStudent: "بيانات الطالب", sSvc: "الخدمة", sTime: "المدة", sFee: "الرسوم", sName: "الاسم",
    confirm: "تأكيد الطلب", done: "تم استلام طلبك بنجاح!", refLbl: "رقم الطلب",
    print: "طباعة الإيصال", email: "إرسال للبريد الجامعي", goHome: "العودة للرئيسية",
    footer: "جامعة جدارا — بوابة خدمات الطلاب الذكية",
    needDig: (r) => `تبقى ${r} أرقام`, needName: "يرجى إدخال الاسم الكامل", ready: "البيانات جاهزة",
    copied: "تم نسخ رقم الطلب", printed: "تم إرسال الإيصال للطباعة", emailed: "تم إرسال نسخة لبريدك الجامعي",
    doneSub: (s, d) => `طلب "${s}" — ${d}`
  },
  en: {
    title: "Smart Student Services | Jadara University", brand: "Jadara University", sub: "Smart Student Services",
    home: "Home", svcNav: "Services", back: "Back", change: "Change", edit: "Edit", copy: "Copy",
    steps: ["Service", "Verify", "Review", "Done"],
    stepOf: (n) => `Step ${n} of 4`,
    desc: "Complete your university requests in simple, fast steps — no waiting in line.",
    start: "Start Service", p1: "Done in under a minute", p2: "Verified by Student ID", p3: "Touch-friendly layout",
    svcTitle: "How can we help you today?", svcSub: "Tap a service to continue",
    selSvc: "Selected Service", vTitle: "Enter your details", vSub: "Enter your name and 9-digit Student ID",
    nameLbl: "Full Name", idLbl: "Student ID", delLbl: "Delivery Option",
    printOpt: "Instant Print", emailOpt: "Send to University Email", next: "Continue",
    rTitle: "Review & Confirm", rSub: "Review your details before confirming",
    cOrder: "Request Details", cStudent: "Student Details", sSvc: "Service", sTime: "Time", sFee: "Fee", sName: "Name",
    confirm: "Confirm Request", done: "Request received!", refLbl: "Order Number",
    print: "Print Receipt", email: "Send to Email", goHome: "Return Home",
    footer: "Jadara University — Smart Student Services",
    needDig: (r) => `${r} more digits`, needName: "Enter your full name", ready: "Ready to continue",
    copied: "Order number copied", printed: "Sent to printer", emailed: "Sent to email",
    doneSub: (s, d) => `"${s}" — ${d}`
  }
};

const def = { lang: "ar", sid: "enrollment", name: "", id: "", del: "print", ref: "" };
const load = () => { try { return { ...def, ...JSON.parse(sessionStorage.getItem("jp") || "{}") }; } catch { return { ...def }; } };
const save = () => { try { sessionStorage.setItem("jp", JSON.stringify(st)); } catch {} };
const st = load();
const page = document.body.dataset.page || "home";
const $ = (id) => document.getElementById(id);
const svc = () => services.find((x) => x.id === st.sid) || services[0];
const back = (url) => (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1 ? history.back() : (location.href = url));
const toast = (m) => { $("toast-msg").textContent = m; bootstrap.Toast.getOrCreateInstance($("toast"), { delay: 2200 }).show(); };

function drawChrome() {
  const t = dict[st.lang], ar = st.lang === "ar";
  document.documentElement.lang = st.lang;
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.title = t.title;
  $("bs").href = `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap${ar ? ".rtl" : ""}.min.css`;

  $("nav").innerHTML = `<nav class="navbar bg-white border-bottom shadow-sm sticky-top py-2"><div class="container justify-content-between gap-2" style="max-width:1060px">
    <a class="navbar-brand d-flex align-items-center gap-2 m-0" href="index.html">
      <span class="bg-primary text-white rounded-3 d-inline-flex align-items-center justify-content-center logo"><i class="bi bi-mortarboard-fill fs-5"></i></span>
      <div class="lh-sm"><div class="fw-bold text-primary small">${t.brand}</div><div class="text-body-secondary" style="font-size:.72rem">${t.sub}</div></div>
    </a>
    <button class="btn btn-outline-primary btn-sm rounded-pill px-3 fw-bold" onclick="toggleLang()"><i class="bi bi-globe2 me-1"></i>${ar ? "EN" : "AR"}</button>
  </div></nav>`;

  const stepMap = { services: 1, verify: 2, review: 3, success: 4 };
  const n = stepMap[page];
  if (n && $("stepper")) {
    const pills = t.steps.map((lbl, i) => {
      const idx = i + 1, done = idx < n || n === 4, act = idx === n && n < 4;
      const cls = done ? "bg-success-subtle text-success" : act ? "active" : "bg-body-tertiary text-body-secondary";
      const bdg = done ? "bg-success text-white" : act ? "bg-white text-primary" : "bg-secondary-subtle text-body-secondary";
      return `<li class="nav-item"><span class="nav-link py-2 ${cls}"><span class="badge rounded-pill ${bdg} me-1">${idx}</span><span class="d-none d-md-inline">${lbl}</span></span></li>`;
    }).join("");
    $("stepper").innerHTML = `<div class="card border-0 shadow-sm rounded-4 mb-3"><div class="card-body py-3 px-4">
      <div class="d-flex justify-content-between mb-2"><span class="fw-bold text-primary">${t.stepOf(n)}</span><span class="badge rounded-pill text-bg-${n === 4 ? "success" : "primary"}">${n * 25}%</span></div>
      <div class="progress mb-3" style="height:8px"><div class="progress-bar bg-${n === 4 ? "success" : "primary"}" style="width:${n * 25}%"></div></div>
      <ul class="nav nav-pills nav-fill gap-2 small fw-semibold">${pills}</ul>
    </div></div>`;
  }

  const fb = { services: "index.html", verify: "services.html", review: "verify.html", success: "review.html" }[page];
  if (fb && $("bar")) {
    $("bar").innerHTML = `<nav class="app-bar"><div class="app-bar-inner">
      <button onclick="back('${fb}')"><i class="bi bi-arrow-${ar ? "right" : "left"}"></i><span>${t.back}</span></button>
      <a href="services.html" class="${page === "services" ? "active" : ""}"><i class="bi bi-grid${page === "services" ? "-fill" : ""}"></i><span>${t.svcNav}</span></a>
      <a href="index.html"><i class="bi bi-house-door"></i><span>${t.home}</span></a>
    </div></nav>`;
  }

  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t[el.dataset.t] || ""));
  document.querySelectorAll(".dir-next").forEach((el) => (el.className = `bi bi-arrow-${ar ? "left" : "right"}${el.dataset.hero ? "-circle-fill ms-2" : " ms-1"} dir-next`));
  if ($("welcome-title")) $("welcome-title").innerHTML = ar ? 'أهلاً بك في<br class="d-sm-none"> خدمات الطلاب الذكية' : "Welcome to Smart Student Services";
}

function toggleLang() { st.lang = st.lang === "ar" ? "en" : "ar"; save(); drawChrome(); init(); }
function setDel(v) {
  st.del = v; save();
  document.querySelectorAll("#del-box button").forEach((b) => {
    b.classList.toggle("btn-primary", b.dataset.val === v);
    b.classList.toggle("btn-outline-primary", b.dataset.val !== v);
  });
}

function check() {
  const t = dict[st.lang], m = $("id-msg"), b = $("next-btn");
  if (!st.id.length) { m.textContent = ""; b.disabled = true; }
  else if (st.id.length < 9) { m.textContent = t.needDig(9 - st.id.length); m.className = "small fw-semibold text-center mb-4 text-warning"; b.disabled = true; }
  else if (!st.name) { m.textContent = t.needName; m.className = "small fw-semibold text-center mb-4 text-warning"; b.disabled = true; }
  else { m.textContent = t.ready; m.className = "small fw-semibold text-center mb-4 text-success"; b.disabled = false; }
}

function init() {
  const t = dict[st.lang], s = svc(), info = s[st.lang];
  if (page === "services") {
    $("grid").innerHTML = services.map((x) => {
      const i = x[st.lang];
      return `<div class="col-12 col-md-6 col-lg-4"><a href="verify.html" onclick="st.sid='${x.id}';save()" class="card h-100 rounded-4 border shadow-sm text-decoration-none service-card ${x.id === st.sid ? "selected" : ""}">
        <div class="card-body d-flex flex-column p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="bg-primary-subtle text-primary rounded-3 d-inline-flex align-items-center justify-content-center service-icon"><i class="bi ${x.icon} fs-4"></i></span>
            <span class="badge rounded-pill text-bg-${x.free ? "success" : "warning"} px-3 py-2">${i[3]}</span>
          </div>
          <h2 class="h5 fw-bold text-primary mb-2">${i[0]}</h2>
          <p class="text-body-secondary small flex-grow-1 mb-3">${i[1]}</p>
          <div class="d-flex justify-content-between align-items-center pt-2 border-top small fw-semibold text-body-secondary">
            <span><i class="bi bi-clock me-1"></i>${i[2]}</span><i class="bi bi-chevron-${st.lang === "ar" ? "left" : "right"} fs-5 text-primary"></i>
          </div>
        </div></a></div>`;
    }).join("");
  }
  if (page === "verify") {
    $("ctx-name").textContent = info[0];
    $("ctx-icon").innerHTML = `<i class="bi ${s.icon}"></i>`;
    const ni = $("name-in"), ii = $("id-in");
    if (!ni.dataset.ok) {
      ni.dataset.ok = "1";
      ni.oninput = () => { st.name = ni.value.trim(); save(); check(); };
      ii.oninput = () => { st.id = ii.value.replace(/\D/g, "").slice(0, 9); ii.value = st.id; save(); check(); };
    }
    ni.value = st.name; ii.value = st.id; setDel(st.del); check();
  }
  if (page === "review") {
    $("sum-svc").textContent = info[0];
    $("sum-name").textContent = st.name || "—";
    $("sum-id").textContent = st.id || "—";
    $("sum-del").textContent = st.del === "print" ? t.printOpt : t.emailOpt;
    $("sum-time").textContent = info[2];
    $("sum-fee").textContent = info[3];
    $("sum-fee").className = `badge rounded-pill px-3 py-1 text-bg-${s.free ? "success" : "warning"}`;
  }
  if (page === "success") {
    if (!st.ref) { st.ref = `#JU-2026-${Math.floor(1000 + Math.random() * 9000)}`; save(); }
    $("done-sub").textContent = t.doneSub(info[0], st.del === "print" ? t.printOpt : t.emailOpt);
    $("ref-num").textContent = st.ref;
  }
}

const goReview = () => st.id.length === 9 && st.name && (location.href = "review.html");
const submitOrder = () => { st.ref = `#JU-2026-${Math.floor(1000 + Math.random() * 9000)}`; save(); location.href = "success.html"; };
const copyRef = () => { navigator.clipboard?.writeText(st.ref).catch(() => {}); toast(dict[st.lang].copied); };
const resetHome = () => { st.name = ""; st.id = ""; st.del = "print"; st.ref = ""; save(); location.href = "index.html"; };

drawChrome();
init();
