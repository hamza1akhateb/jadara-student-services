const services = [
  {
    id: "enrollment",
    icon: "bi-file-earmark-check-fill",
    ar: { title: "إصدار شهادة قيد", desc: "شهادة رسمية تثبت التحاقك بالجامعة للفصل الحالي.", time: "فوري", fee: "مجانية", free: true },
    en: { title: "Enrollment Certificate", desc: "Official letter confirming your current enrollment.", time: "Instant", fee: "Free", free: true }
  },
  {
    id: "transcript",
    icon: "bi-journal-bookmark-fill",
    ar: { title: "كشف علامات رسمي", desc: "نسخة رسمية مصدقة من سجلك الأكاديمي.", time: "15 – 30 دقيقة", fee: "3.00 د.أ", free: false },
    en: { title: "Official Transcript", desc: "Certified copy of your academic record and GPA.", time: "15 – 30 mins", fee: "3.00 JOD", free: false }
  },
  {
    id: "clearance",
    icon: "bi-shield-check",
    ar: { title: "طلب براءة ذمة / تأجيل", desc: "تقديم طلب براءة ذمة أو تأجيل الفصل الدراسي.", time: "1 – 2 يوم عمل", fee: "حسب الإجراء", free: false },
    en: { title: "Clearance / Deferral", desc: "Submit a clearance or semester deferral request.", time: "1 – 2 business days", fee: "Varies", free: false }
  },
  {
    id: "fees",
    icon: "bi-wallet2",
    ar: { title: "الاستعلام عن الرسوم والمنح", desc: "عرض الرصيد المالي وحالة المنح أو الإعفاءات.", time: "فوري", fee: "مجانية", free: true },
    en: { title: "Fees & Scholarships", desc: "View balance, payments, and scholarship status.", time: "Instant", fee: "Free", free: true }
  },
  {
    id: "advising",
    icon: "bi-calendar2-check-fill",
    ar: { title: "حجز موعد مع الإرشاد الأكاديمي", desc: "احجز موعداً سريعاً مع مرشدك الأكاديمي.", time: "تأكيد فوري", fee: "مجانية", free: true },
    en: { title: "Academic Advising", desc: "Book a session with your academic advisor.", time: "Instant", fee: "Free", free: true }
  }
];

const text = {
  ar: {
    pageTitle: "بوابة خدمات الطلاب الذكية | جامعة جدارا",
    brandTitle: "جامعة جدارا",
    brandSub: "منصة خدمات الطلاب الذكية",
    home: "الرئيسية",
    servicesNav: "الخدمات",
    back: "رجوع",
    s1: "اختيار الخدمة",
    s2: "التحقق",
    s3: "المراجعة والتأكيد",
    s4: "تم الإرسال",
    welcomeDesc: "أنجز طلباتك الجامعية بخطوات بسيطة وسريعة، دون انتظار في الطوابير.",
    start: "ابدأ الخدمة",
    p1: "إنجاز فوري خلال دقيقة",
    p2: "تحقق آمن بالرقم الجامعي",
    p3: "مصممة للمس السريع",
    svcTitle: "كيف يمكننا مساعدتك اليوم؟",
    svcSub: "اضغط على الخدمة المطلوبة للمتابعة",
    selectedSvc: "الخدمة المختارة",
    change: "تغيير",
    verifyTitle: "أدخل بياناتك",
    verifySub: "أدخل اسمك ورقمك الجامعي المكون من 9 أرقام",
    nameLabel: "الاسم الكامل",
    idLabel: "الرقم الجامعي",
    deliveryLabel: "طريقة الاستلام",
    optPrint: "طباعة فورية",
    optEmail: "إرسال للبريد الجامعي",
    next: "متابعة",
    revTitle: "مراجعة وتأكيد الطلب",
    revSub: "راجع بياناتك قبل تأكيد الطلب",
    cardOrder: "تفاصيل الطلب",
    cardStudent: "بيانات الطالب",
    sumSvc: "الخدمة",
    sumTime: "المدة المتوقعة",
    sumFee: "الرسوم",
    sumName: "الاسم",
    edit: "تعديل",
    confirm: "تأكيد الطلب",
    doneTitle: "تم استلام طلبك بنجاح!",
    refLabel: "رقم الطلب",
    copy: "نسخ",
    print: "طباعة الإيصال",
    email: "إرسال للبريد الجامعي",
    another: "خدمة أخرى",
    returnHome: "العودة للرئيسية",
    footer: "جامعة جدارا — بوابة خدمات الطلاب الذكية",
    stepOf: (n) => `الخطوة ${n} من 4`,
    needDigits: (r) => `تبقى ${r} أرقام`,
    needName: "يرجى إدخال الاسم الكامل",
    ready: "البيانات جاهزة للمتابعة",
    copied: "تم نسخ رقم الطلب",
    printed: "تم إرسال الإيصال للطباعة",
    emailed: "تم إرسال نسخة لبريدك الجامعي",
    doneSub: (svc, del) => `طلب "${svc}" — ${del}`
  },
  en: {
    pageTitle: "Smart Student Services | Jadara University",
    brandTitle: "Jadara University",
    brandSub: "Smart Student Services",
    home: "Home",
    servicesNav: "Services",
    back: "Back",
    s1: "Select Service",
    s2: "Verify",
    s3: "Review",
    s4: "Done",
    welcomeDesc: "Complete your university requests in simple, fast steps — no waiting in line.",
    start: "Start Service",
    p1: "Done in under a minute",
    p2: "Verified by Student ID",
    p3: "Touch-friendly layout",
    svcTitle: "How can we help you today?",
    svcSub: "Tap a service to continue",
    selectedSvc: "Selected Service",
    change: "Change",
    verifyTitle: "Enter your details",
    verifySub: "Enter your name and 9-digit Student ID",
    nameLabel: "Full Name",
    idLabel: "Student ID",
    deliveryLabel: "Delivery Option",
    optPrint: "Instant Print",
    optEmail: "Send to University Email",
    next: "Continue",
    revTitle: "Review & Confirm",
    revSub: "Review your details before confirming",
    cardOrder: "Request Details",
    cardStudent: "Student Details",
    sumSvc: "Service",
    sumTime: "Estimated Time",
    sumFee: "Fee",
    sumName: "Name",
    edit: "Edit",
    confirm: "Confirm Request",
    doneTitle: "Request received!",
    refLabel: "Order Number",
    copy: "Copy",
    print: "Print Receipt",
    email: "Send to Email",
    another: "New Service",
    returnHome: "Return Home",
    footer: "Jadara University — Smart Student Services",
    stepOf: (n) => `Step ${n} of 4`,
    needDigits: (r) => `${r} more digits needed`,
    needName: "Please enter your full name",
    ready: "Ready to continue",
    copied: "Order number copied",
    printed: "Receipt sent to printer",
    emailed: "Copy sent to university email",
    doneSub: (svc, del) => `"${svc}" — ${del}`
  }
};

const defaultState = {
  lang: "ar",
  serviceId: "enrollment",
  studentName: "",
  studentId: "",
  delivery: "print",
  refNum: ""
};

function loadState() {
  try {
    const raw = sessionStorage.getItem("jadara_portal");
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    sessionStorage.setItem("jadara_portal", JSON.stringify(state));
  } catch {}
}

let state = loadState();
const page = document.body.dataset.page || "home";

function getSvc() {
  return services.find((s) => s.id === state.serviceId) || services[0];
}

function updateClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const locale = state.lang === "ar" ? "ar-JO" : "en-US";
  el.textContent = new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  document.getElementById("toast-msg").textContent = msg;
  bootstrap.Toast.getOrCreateInstance(el, { delay: 2400 }).show();
}

function goBack(fallback) {
  if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
    history.back();
  } else {
    location.href = fallback || "index.html";
  }
}

function applyDirectionAndText() {
  const t = text[state.lang];
  const isAr = state.lang === "ar";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.title = t.pageTitle;

  const bs = document.getElementById("bootstrap-css");
  const targetHref = isAr
    ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
    : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
  if (bs && bs.href !== targetHref) bs.href = targetHref;

  const langLabel = document.getElementById("lang-label");
  if (langLabel) langLabel.textContent = isAr ? "EN" : "AR";

  const welcomeTitle = document.getElementById("welcome-title");
  if (welcomeTitle) {
    welcomeTitle.innerHTML = isAr
      ? 'أهلاً بك في<br class="d-sm-none" /> خدمات الطلاب الذكية'
      : "Welcome to Smart Student Services";
  }

  document.querySelectorAll("[data-t]").forEach((el) => {
    const k = el.getAttribute("data-t");
    if (t[k]) el.textContent = t[k];
  });

  document.querySelectorAll(".dir-next").forEach((icon) => {
    icon.classList.remove("bi-arrow-left", "bi-arrow-right", "bi-arrow-left-circle-fill", "bi-arrow-right-circle-fill");
    const isHero = icon.dataset.hero === "1";
    icon.classList.add(isHero
      ? (isAr ? "bi-arrow-left-circle-fill" : "bi-arrow-right-circle-fill")
      : (isAr ? "bi-arrow-left" : "bi-arrow-right"));
  });

  document.querySelectorAll(".dir-back").forEach((icon) => {
    icon.classList.remove("bi-arrow-left", "bi-arrow-right");
    icon.classList.add(isAr ? "bi-arrow-right" : "bi-arrow-left");
  });

  const stepMap = { services: 1, verify: 2, review: 3, success: 4 };
  const step = stepMap[page];
  if (step) {
    const stepTitle = document.getElementById("step-title");
    if (stepTitle) stepTitle.textContent = t.stepOf(step);
  }
}

function toggleLang() {
  state.lang = state.lang === "ar" ? "en" : "ar";
  saveState();
  applyDirectionAndText();
  updateClock();
  initPage();
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  const arrow = state.lang === "ar" ? "bi-chevron-left" : "bi-chevron-right";

  grid.innerHTML = services.map((s) => {
    const info = s[state.lang];
    const selected = s.id === state.serviceId ? "selected" : "";
    const badge = info.free ? "text-bg-success" : "text-bg-warning";

    return `
      <div class="col-12 col-md-6 col-lg-4">
        <a href="verify.html" class="card h-100 rounded-4 border shadow-sm text-decoration-none service-card ${selected}" onclick="pickService('${s.id}')">
          <div class="card-body d-flex flex-column p-4">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <span class="bg-primary-subtle text-primary rounded-3 d-inline-flex align-items-center justify-content-center service-icon">
                <i class="bi ${s.icon} fs-4"></i>
              </span>
              <span class="badge rounded-pill ${badge} px-3 py-2">${info.fee}</span>
            </div>
            <h3 class="h5 fw-bold text-primary mb-2">${info.title}</h3>
            <p class="text-body-secondary small flex-grow-1 mb-3">${info.desc}</p>
            <div class="d-flex align-items-center justify-content-between pt-2 border-top small fw-semibold text-body-secondary">
              <span><i class="bi bi-clock me-1"></i>${info.time}</span>
              <i class="bi ${arrow} fs-5 text-primary"></i>
            </div>
          </div>
        </a>
      </div>`;
  }).join("");
}

function pickService(id) {
  state.serviceId = id;
  saveState();
}

function setDelivery(val) {
  state.delivery = val;
  saveState();
  document.querySelectorAll("#delivery-box button").forEach((btn) => {
    const active = btn.dataset.val === val;
    btn.classList.toggle("btn-primary", active);
    btn.classList.toggle("btn-outline-primary", !active);
  });
}

function validateVerify() {
  const t = text[state.lang];
  const msg = document.getElementById("id-msg");
  const btn = document.getElementById("next-btn");
  if (!msg || !btn) return;

  if (state.studentId.length === 0) {
    msg.textContent = "";
    btn.disabled = true;
  } else if (state.studentId.length < 9) {
    msg.textContent = t.needDigits(9 - state.studentId.length);
    msg.className = "small fw-semibold text-center mb-4 text-warning";
    btn.disabled = true;
  } else if (!state.studentName) {
    msg.textContent = t.needName;
    msg.className = "small fw-semibold text-center mb-4 text-warning";
    btn.disabled = true;
  } else {
    msg.textContent = t.ready;
    msg.className = "small fw-semibold text-center mb-4 text-success";
    btn.disabled = false;
  }
}

function initVerify() {
  const svc = getSvc();
  document.getElementById("ctx-name").textContent = svc[state.lang].title;
  document.getElementById("ctx-icon").innerHTML = `<i class="bi ${svc.icon}"></i>`;

  const nameInput = document.getElementById("name-input");
  const idInput = document.getElementById("id-input");

  if (!nameInput.dataset.bound) {
    nameInput.dataset.bound = "1";
    nameInput.addEventListener("input", () => {
      state.studentName = nameInput.value.trim();
      saveState();
      validateVerify();
    });
    idInput.addEventListener("input", () => {
      state.studentId = idInput.value.replace(/\D/g, "").slice(0, 9);
      idInput.value = state.studentId;
      saveState();
      validateVerify();
    });
  }

  nameInput.value = state.studentName;
  idInput.value = state.studentId;
  setDelivery(state.delivery);
  validateVerify();
}

function goReview() {
  if (state.studentId.length !== 9 || !state.studentName) return;
  location.href = "review.html";
}

function initReview() {
  const svc = getSvc()[state.lang];
  const t = text[state.lang];
  document.getElementById("sum-svc").textContent = svc.title;
  document.getElementById("sum-name").textContent = state.studentName || "—";
  document.getElementById("sum-id").textContent = state.studentId || "—";
  document.getElementById("sum-delivery").textContent = state.delivery === "print" ? t.optPrint : t.optEmail;
  document.getElementById("sum-time").textContent = svc.time;

  const fee = document.getElementById("sum-fee");
  fee.textContent = svc.fee;
  fee.className = `badge rounded-pill px-3 py-1 ${svc.free ? "text-bg-success" : "text-bg-warning"}`;
}

function submitOrder() {
  state.refNum = `#JU-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  saveState();
  location.href = "success.html";
}

function initSuccess() {
  if (!state.refNum) {
    state.refNum = `#JU-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    saveState();
  }
  const t = text[state.lang];
  const del = state.delivery === "print" ? t.optPrint : t.optEmail;
  document.getElementById("done-sub").textContent = t.doneSub(getSvc()[state.lang].title, del);
  document.getElementById("ref-num").textContent = state.refNum;
}

function copyRef() {
  if (navigator.clipboard) navigator.clipboard.writeText(state.refNum).catch(() => {});
  toast(text[state.lang].copied);
}

function notify(type) {
  toast(type === "print" ? text[state.lang].printed : text[state.lang].emailed);
}

function resetHome() {
  state.studentName = "";
  state.studentId = "";
  state.delivery = "print";
  state.refNum = "";
  saveState();
  location.href = "index.html";
}

function initPage() {
  if (page === "services") renderServices();
  if (page === "verify") initVerify();
  if (page === "review") initReview();
  if (page === "success") initSuccess();
}

applyDirectionAndText();
updateClock();
initPage();
setInterval(updateClock, 30000);
