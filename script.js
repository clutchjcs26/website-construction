const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.round(v).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.round(v).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.round(v).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Vanguard Engenharia — Arquitetura & Construção · Luanda",
        "brand.sub": "Engenharia & Obras · Luanda",
        "nav.works": "Obras",
        "nav.estimator": "Simulador m²",
        "nav.quote": "Orçamento",
        "header.cta": "Simular Obra ↗",
        "header.ctaMobile": "Simular Orçamento",
        "hero.status": "Engenharia Certificada · Luanda & Angola",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Engenharia rigorosa,</span></span><span class="mask-line"><span class="mask-inner"><em>obras entregues</em></span></span><span class="mask-line"><span class="mask-inner">no prazo e no custo.</span></span>',
        "hero.lead": "Moradias chave-na-mão, edifícios corporativos e reabilitações técnicas com cronograma transparente, garantia estrutural de 5 anos e simulador de investimento em tempo real.",
        "hero.ctaPrimary": "Simular Custo por m²",
        "hero.ctaSecondary": "Ver Obras Entregues",
        "hero.scroll": "Scroll para explorar",
        "stage.sim": "Simular este tipo",
        "stage.t0": "Residencial",
        "stage.t1": "Corporativo",
        "stage.t2": "Reabilitação",
        "marquee.text": "<span>12 ANOS DE ENGENHARIA EM ANGOLA</span><i>✦</i><span>GARANTIA ESTRUTURAL DE 5 ANOS</span><i>✦</i><span>ORÇAMENTO FECHADO POR FASE</span><i>✦</i><span>FISCALIZAÇÃO &amp; CHAVE-NA-MÃO</span><i>✦</i>",
        "sim.eyebrow": "Simulador Técnico · Cálculo Instantâneo",
        "sim.title": "Estima o investimento<br><em>antes da primeira reunião.</em>",
        "sim.lead": "Ajusta a tipologia, área em m² e padrão de acabamento para veres o custo estimado em Kz, US$, € ou R$ e enviar direto à equipa técnica.",
        "sim.typeLabel": "01 · Tipologia da Obra",
        "sim.turnkey": "Chave-na-Mão",
        "sim.commercial": "Corporativo",
        "sim.remodel": "Remodelação",
        "sim.areaLabel": "02 · Área Bruta de Construção",
        "sim.finishLabel": "03 · Padrão de Acabamento",
        "sim.standard": "Essencial",
        "sim.executive": "Executivo",
        "sim.luxury": "Alto Luxo",
        "sim.estimateLabel": "ESTIMATIVA INDICATIVA",
        "sim.timelineLabel": "Prazo médio",
        "sim.warrantyLabel": "Garantia",
        "sim.warrantyVal": "5 anos",
        "sim.cta": "Levar Simulação para Proposta →",
        "manifesto.lines": '<span>BETÃO.</span><span class="serif-line">Cálculo rigoroso.</span><span>OBRA ENTREGUE.</span>',
        "w1.tag": "01 · RESIDENCIAL · 420 M²",
        "w1.title": "Residência Horizonte Talatona",
        "w1.desc": "Chave-na-mão em betão armado, domótica integrada e piscina infinita concluída em 10 meses.",
        "w2.tag": "02 · CORPORATIVO · 1.400 M²",
        "w2.title": "Torre Empresarial Ingombota",
        "w2.desc": "Estrutura mista, fachada cortina térmica e certificação técnica para escritórios classe A.",
        "w3.tag": "03 · PROJETO & FISCALIZAÇÃO",
        "w3.title": "Auditoria & Reabilitação",
        "w3.desc": "Modernização elétrica, hidráulica e gestão de obra com relatórios fotográficos semanais.",
        "quote.eyebrow": "Equipa de Engenharia · WhatsApp",
        "quote.title": "Recebe uma proposta técnica <em>em 48 horas.</em>",
        "quote.lead": "A tua simulação por m² vai automaticamente anexada ao pedido para a nossa direção de obra preparar o cronograma.",
        "quote.attachedLabel": "SIMULAÇÃO ANEXADA",
        "form.kicker": "ORÇAMENTO DE OBRA",
        "form.heading": "Dados do projeto",
        "form.nameLabel": "Nome ou empresa",
        "form.namePlaceholder": "Ex.: Eng. Ricardo Tavares",
        "form.locLabel": "Localização da obra",
        "form.locPlaceholder": "Ex.: Talatona, Luanda",
        "form.startLabel": "Previsão de início",
        "form.now": "Imediato (30 dias)",
        "form.q1": "Próximos 3 meses",
        "form.year": "Planeamento 2026",
        "form.submit": "Enviar Simulação no WhatsApp",
        "footer.years": "anos de excelência",
        "footer.credit": 'Demo interativa por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        monthsLabel: "meses",
        errReq: "Indica o teu nome e a localização da obra.",
        okWa: "A abrir o WhatsApp com a simulação técnica pronta...",
        waHead: "Olá Vanguard Engenharia! Fiz esta simulação e quero uma proposta técnica:",
        waClient: "Cliente",
        waLoc: "Localização",
        waStart: "Previsão",
        waSim: "Simulação",
    },
    en: {
        pageTitle: "Vanguard Engineering — Architecture & Civil Construction",
        "brand.sub": "Engineering & Build · Luanda",
        "nav.works": "Projects",
        "nav.estimator": "m² Estimator",
        "nav.quote": "Proposal",
        "header.cta": "Estimate Build ↗",
        "header.ctaMobile": "Estimate Project",
        "hero.status": "Certified Civil Engineering · Luanda & Angola",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Rigorous engineering,</span></span><span class="mask-line"><span class="mask-inner"><em>builds delivered</em></span></span><span class="mask-line"><span class="mask-inner">on time and budget.</span></span>',
        "hero.lead": "Turnkey villas, commercial structures, and architectural renovations backed by fixed milestones, a 5-year structural warranty, and live m² budget estimation.",
        "hero.ctaPrimary": "Estimate Cost per m²",
        "hero.ctaSecondary": "View Delivered Works",
        "hero.scroll": "Scroll to explore",
        "stage.sim": "Estimate this type",
        "stage.t0": "Residential",
        "stage.t1": "Commercial",
        "stage.t2": "Renovation",
        "marquee.text": "<span>12 YEARS OF ENGINEERING IN ANGOLA</span><i>✦</i><span>5-YEAR STRUCTURAL WARRANTY</span><i>✦</i><span>MILESTONE-LOCKED BUDGETS</span><i>✦</i><span>TURNKEY &amp; SITE SUPERVISION</span><i>✦</i>",
        "sim.eyebrow": "Technical Estimator · Instant Calculation",
        "sim.title": "Estimate your budget<br><em>before our first meeting.</em>",
        "sim.lead": "Adjust project type, total m², and finish standard to inspect indicative costs in Kz, US$, €, or R$ and send directly to our engineering desk.",
        "sim.typeLabel": "01 · Project Type",
        "sim.turnkey": "Turnkey Home",
        "sim.commercial": "Commercial",
        "sim.remodel": "Renovation",
        "sim.areaLabel": "02 · Gross Floor Area",
        "sim.finishLabel": "03 · Finish Standard",
        "sim.standard": "Essential",
        "sim.executive": "Executive",
        "sim.luxury": "Bespoke Luxury",
        "sim.estimateLabel": "INDICATIVE BUDGET",
        "sim.timelineLabel": "Est. timeline",
        "sim.warrantyLabel": "Warranty",
        "sim.warrantyVal": "5 years",
        "sim.cta": "Attach Estimate to Proposal →",
        "manifesto.lines": '<span>CONCRETE.</span><span class="serif-line">Exact calculation.</span><span>DELIVERED ON TIME.</span>',
        "w1.tag": "01 · RESIDENTIAL · 420 M²",
        "w1.title": "Horizonte Residence Talatona",
        "w1.desc": "Reinforced concrete turnkey residence with smart automation and infinity pool completed in 10 months.",
        "w2.tag": "02 · COMMERCIAL · 1,400 M²",
        "w2.title": "Ingombota Corporate Tower",
        "w2.desc": "Composite structural core, glazed thermal curtain wall, and Class-A executive office fit-out.",
        "w3.tag": "03 · DESIGN & SUPERVISION",
        "w3.title": "Audit & Renovation",
        "w3.desc": "Full MEP upgrades, architectural finishes, and weekly photographic site supervision reports.",
        "quote.eyebrow": "Engineering Desk · WhatsApp",
        "quote.title": "Receive a technical proposal <em>in 48 hours.</em>",
        "quote.lead": "Your live m² calculation attaches automatically so our senior engineers can prepare an exact phase schedule.",
        "quote.attachedLabel": "ATTACHED ESTIMATE",
        "form.kicker": "TECHNICAL PROPOSAL",
        "form.heading": "Project details",
        "form.nameLabel": "Name or company",
        "form.namePlaceholder": "e.g., Mark Ribeiro",
        "form.locLabel": "Project location",
        "form.locPlaceholder": "e.g., Talatona, Luanda",
        "form.startLabel": "Target start",
        "form.now": "Immediate (30 days)",
        "form.q1": "Next 3 months",
        "form.year": "2026 Planning",
        "form.submit": "Send Estimate on WhatsApp",
        "footer.years": "years of excellence",
        "footer.credit": 'Interactive demo by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        monthsLabel: "months",
        errReq: "Please enter your name and project location.",
        okWa: "Opening WhatsApp with your engineering estimate ready...",
        waHead: "Hi Vanguard Engineering! I ran this estimate and want a technical proposal:",
        waClient: "Client",
        waLoc: "Location",
        waStart: "Target start",
        waSim: "Estimate",
    },
};

const HERO_UNIVERSES = [
    { type: "turnkey", word: "ESTRUTURA", edge: "#101214", center: "#3a2b15", accent: "#e59a24", glow: "rgba(229,154,36,0.34)", sqmRate: 550000, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=82", pt: { idx: "01 / 03 — RESIDENCIAL CHAVE-NA-MÃO", badge: "Residencial · Chave-na-Mão", specs: "420 m² · 10 meses", title: "Residência Horizonte Talatona", desc: "Estrutura em betão armado, fachada ventilada e acabamentos premium chave-na-mão." }, en: { idx: "01 / 03 — TURNKEY RESIDENTIAL", badge: "Residential · Turnkey", specs: "420 m² · 10 months", title: "Horizonte Residence Talatona", desc: "Reinforced concrete structure, ventilated facade, and luxury turnkey handover." } },
    { type: "commercial", word: "CORPORATIVO", edge: "#0c1118", center: "#1a304d", accent: "#60a5fa", glow: "rgba(96,165,250,0.3)", sqmRate: 680000, img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=82", pt: { idx: "02 / 03 — ESTRUTURA CORPORATIVA", badge: "Corporativo · Estrutura", specs: "1.400 m² · 16 meses", title: "Torre Empresarial Ingombota", desc: "Execução estrutural e fachada técnica para escritórios executivos de classe A." }, en: { idx: "02 / 03 — COMMERCIAL STRUCTURE", badge: "Commercial · Structure", specs: "1,400 m² · 16 months", title: "Ingombota Corporate Tower", desc: "Structural execution and glazed curtain wall for Class-A executive offices." } },
    { type: "remodel", word: "PRECISÃO", edge: "#0f140d", center: "#2c3d1b", accent: "#a3e635", glow: "rgba(163,230,53,0.28)", sqmRate: 320000, img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=82", pt: { idx: "03 / 03 — REABILITAÇÃO", badge: "Remodelação · 90 dias", specs: "280 m² · Reabilitação", title: "Reabilitação de Interiores", desc: "Modernização elétrica, hidráulica e acabamentos arquitetónicos com orçamento fechado." }, en: { idx: "03 / 03 — RENOVATION", badge: "Renovation · 90 days", specs: "280 m² · Upgrade", title: "Architectural Renovation", desc: "Electrical, plumbing, HVAC, and contemporary interior finishes on a fixed budget." } },
];

const RATES = { turnkey: 550000, commercial: 680000, remodel: 320000 };
const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentStage = 0;
let simType = "turnkey";
let simArea = 280;
let simMult = 1;
let slideSlot = "a";
let autoTimer = null;
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }

const rootEl = document.documentElement;
const giantWordEl = document.getElementById("hero-giant-word");
function setUniverse(idx, animate = true) {
    currentStage = idx;
    const u = HERO_UNIVERSES[idx];
    const copy = u[currentLang];
    rootEl.style.setProperty("--hero-edge", u.edge);
    rootEl.style.setProperty("--hero-center", u.center);
    rootEl.style.setProperty("--accent", u.accent);
    rootEl.style.setProperty("--accent-glow", u.glow);

    if (animate && giantWordEl.textContent !== u.word) {
        giantWordEl.classList.add("is-switching");
        setTimeout(() => { giantWordEl.textContent = u.word; giantWordEl.classList.remove("is-switching"); }, 180);
    } else { giantWordEl.textContent = u.word; }

    document.getElementById("hero-index").textContent = copy.idx;
    document.getElementById("dossier-badge").textContent = copy.badge;
    document.getElementById("dossier-specs").textContent = copy.specs;
    document.getElementById("dossier-title").textContent = copy.title;
    document.getElementById("dossier-desc").textContent = copy.desc;
    document.getElementById("dossier-rate").textContent = `${formatPrice(u.sqmRate)} / m²`;

    const cur = slideSlot === "a" ? document.getElementById("hero-slide-a") : document.getElementById("hero-slide-b");
    const next = slideSlot === "a" ? document.getElementById("hero-slide-b") : document.getElementById("hero-slide-a");
    if (animate && cur.src !== u.img) {
        next.classList.remove("is-exiting", "is-active");
        next.src = u.img; next.alt = copy.title; next.removeAttribute("aria-hidden");
        void next.offsetWidth;
        cur.classList.remove("is-active"); cur.classList.add("is-exiting"); cur.setAttribute("aria-hidden", "true");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = u.img; cur.alt = copy.title; }

    document.querySelectorAll(".orb-item").forEach((b, i) => { b.classList.toggle("is-active", i === idx); b.setAttribute("aria-selected", String(i === idx)); });
}
function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setUniverse((currentStage + 1) % HERO_UNIVERSES.length, true), 5800);
}
document.querySelectorAll(".orb-item").forEach((b) => b.addEventListener("click", () => { setUniverse(Number(b.dataset.stage), true); startAuto(); }));

/* Live m² Estimator */
const simAreaInput = document.getElementById("sim-area");
function updateEstimator() {
    const dict = TRANSLATIONS[currentLang];
    const rateAoa = RATES[simType] * simMult;
    const totalAoa = rateAoa * simArea;
    const minMo = Math.max(3, Math.round(simArea / (simType === "remodel" ? 70 : 35)));
    const maxMo = minMo + 2;
    const typeLabel = dict[`sim.${simType}`];

    document.getElementById("sim-area-val").textContent = `${simArea.toLocaleString("pt-PT")} m²`;
    document.getElementById("sim-total").textContent = formatPrice(totalAoa);
    document.getElementById("sim-breakdown").textContent = `${simArea.toLocaleString("pt-PT")} m² · ${formatPrice(rateAoa)}/m²`;
    document.getElementById("sim-timeline").textContent = `${minMo}–${maxMo} ${dict.monthsLabel}`;
    document.getElementById("attached-sim").textContent = `${typeLabel} · ${simArea} m² · ${formatPrice(totalAoa)}`;
}

document.querySelectorAll("#sim-type-bar .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        simType = btn.dataset.type;
        document.querySelectorAll("#sim-type-bar .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateEstimator();
    });
});
document.querySelectorAll("#sim-finish-bar .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        simMult = Number(btn.dataset.mult);
        document.querySelectorAll("#sim-finish-bar .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateEstimator();
    });
});
simAreaInput.addEventListener("input", () => { simArea = Number(simAreaInput.value); updateEstimator(); });
document.getElementById("dossier-sim").addEventListener("click", () => {
    simType = HERO_UNIVERSES[currentStage].type;
    document.querySelectorAll("#sim-type-bar .seg-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.type === simType));
    updateEstimator();
    document.getElementById("simulador").scrollIntoView({ behavior: "smooth" });
    revealTargetSection("#simulador");
});

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setUniverse(currentStage, false); updateEstimator(); }
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    setUniverse(currentStage, false);
    updateEstimator();
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

const quoteForm = document.getElementById("quote-form");
const formStatus = document.getElementById("form-status");
quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = quoteForm.elements.name.value.trim();
    const loc = quoteForm.elements.location.value.trim();
    formStatus.classList.remove("is-error");
    if (!name || !loc) { formStatus.textContent = dict.errReq; formStatus.classList.add("is-error"); return; }
    const simSummary = document.getElementById("attached-sim").textContent;
    const msg = `${dict.waHead}\n\n${dict.waClient}: ${name}\n${dict.waLoc}: ${loc}\n${dict.waStart}: ${quoteForm.elements.start.value}\n${dict.waSim}: ${simSummary}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const giantLayer = document.getElementById("hero-giant-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 0.98;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => {
            const elY = el.getBoundingClientRect().top + window.scrollY;
            if (elY <= limitY || t.contains(el)) el.classList.add("is-visible");
        });
    }
    setTimeout(revealInView, 150);
    setTimeout(revealInView, 500);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    if (!reducedMotion && st < window.innerHeight * 1.2) giantLayer.style.transform = `translateY(${st * 0.15}px)`;
    if (!reducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const offset = (el.getBoundingClientRect().top - window.innerHeight * 0.5) * (Number(el.dataset.parallax) || 0.05);
            el.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
    }
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
document.querySelectorAll('a[href^="#"]').forEach((l) => l.addEventListener("click", () => revealTargetSection(l.getAttribute("href"))));
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const visualFrame = document.getElementById("visual-frame");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursorEl.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
    const heroEl = document.getElementById("hero");
    heroEl.addEventListener("mousemove", (e) => { const r = heroEl.getBoundingClientRect(); visualFrame.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px, 0)`; });
    heroEl.addEventListener("mouseleave", () => { visualFrame.style.transform = ""; });
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
    document.querySelectorAll("[data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", () => { cursorLabel.textContent = el.dataset.cursor; cursorEl.classList.add("is-expanded"); });
        el.addEventListener("mouseleave", () => { cursorEl.classList.remove("is-expanded"); cursorLabel.textContent = ""; });
    });
}

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
startAuto();
