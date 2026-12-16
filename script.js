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
        "nav.estimator": "Simulador m²",
        "nav.phases": "Processo",
        "nav.works": "Obras",
        "nav.quote": "Orçamento",
        "header.cta": "Simular Obra ↗",
        "header.ctaMobile": "Simular Orçamento",
        "hero.cert": "ENGENHARIA CIVIL CERTIFICADA · ISO 9001",
        "hero.kicker": "CHAVE-NA-MÃO · ESTRUTURAS · REABILITAÇÃO",
        "hero.title": '<span class="mask-line"><span class="mask-inner">ENGENHARIA</span></span><span class="mask-line"><span class="mask-inner"><em>DE PRECISÃO</em></span></span><span class="mask-line"><span class="mask-inner">NO PRAZO.</span></span>',
        "hero.lead": "Moradias de alto padrão, edifícios corporativos e reabilitações técnicas com cronograma fechado por fase e simulador imediato de custo por m².",
        "hero.ctaPrimary": "Abrir Simulador m² →",
        "hero.ctaSecondary": "Obras Entregues",
        "tel.t1": "Anos de Engenharia",
        "tel.t2": "Obras Entregues",
        "tel.t3": "Garantia Estrutural",
        "tel.t4": "Orçamento Fechado",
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
        "phases.eyebrow": "Execução Controlada · 4 Etapas",
        "phases.title": "Do terreno limpo <em>à entrega das chaves.</em>",
        "ph.p1.t": "Projeto & Licenciamento",
        "ph.p1.d": "Levantamento topográfico, arquitetura 3D, cálculo estrutural e mapa de quantidades fechado.",
        "ph.p2.t": "Fundações & Estrutura",
        "ph.p2.d": "Betão armado ensaiado em laboratório com fiscalização semanal e relatórios fotográficos.",
        "ph.p3.t": "Especialidades & Acabamentos",
        "ph.p3.d": "Redes elétricas, AVAC, domótica, pedra natural e carpintaria executada sob medida.",
        "ph.p4.t": "Vistoria & Garantia 5 Anos",
        "ph.p4.d": "Entrega formal chave-na-mão com dossiê técnico completo e cobertura estrutural de 5 anos.",
        "works.eyebrow": "Portfólio Técnico",
        "works.title": "Obras entregues <em>com rigor.</em>",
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
        "nav.estimator": "m² Estimator",
        "nav.phases": "Process",
        "nav.works": "Projects",
        "nav.quote": "Proposal",
        "header.cta": "Estimate Build ↗",
        "header.ctaMobile": "Estimate Project",
        "hero.cert": "CERTIFIED CIVIL ENGINEERING · ISO 9001",
        "hero.kicker": "TURNKEY · STRUCTURES · RENOVATION",
        "hero.title": '<span class="mask-line"><span class="mask-inner">PRECISION</span></span><span class="mask-line"><span class="mask-inner"><em>ENGINEERING</em></span></span><span class="mask-line"><span class="mask-inner">ON TIME.</span></span>',
        "hero.lead": "Turnkey villas, commercial structures, and technical renovations backed by locked milestones and an instant m² budget estimator.",
        "hero.ctaPrimary": "Open m² Estimator →",
        "hero.ctaSecondary": "Delivered Works",
        "tel.t1": "Years Engineering",
        "tel.t2": "Delivered Works",
        "tel.t3": "Structural Warranty",
        "tel.t4": "Locked Budget",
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
        "phases.eyebrow": "Controlled Execution · 4 Stages",
        "phases.title": "From cleared plot <em>to key handover.</em>",
        "ph.p1.t": "Design & Permits",
        "ph.p1.d": "Topographic survey, 3D architecture, structural calculations, and locked bill of quantities.",
        "ph.p2.t": "Foundations & Core",
        "ph.p2.d": "Lab-tested reinforced concrete with weekly engineering supervision and photo logs.",
        "ph.p3.t": "MEP & Finishes",
        "ph.p3.d": "Electrical, HVAC, smart automation, natural stone, and bespoke architectural joinery.",
        "ph.p4.t": "Handover & 5-Yr Warranty",
        "ph.p4.d": "Formal turnkey inspection with complete as-built dossier and 5-year structural coverage.",
        "works.eyebrow": "Technical Portfolio",
        "works.title": "Works delivered <em>with rigor.</em>",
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

const RATES = { turnkey: 550000, commercial: 680000, remodel: 320000 };
const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let simType = "turnkey";
let simArea = 280;
let simMult = 1;
let displayedAoa = 154000000;
let estimatorTween = null;
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }

const simAreaInput = document.getElementById("sim-area");
const simTotalEl = document.getElementById("sim-total");
const simMeterEl = document.getElementById("sim-meter-fill");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;

function updateEstimator(animateNumber = true) {
    const dict = TRANSLATIONS[currentLang];
    const rateAoa = RATES[simType] * simMult;
    const targetAoa = rateAoa * simArea;
    const minMo = Math.max(3, Math.round(simArea / (simType === "remodel" ? 70 : 35)));
    const maxMo = minMo + 2;
    const typeLabel = dict[`sim.${simType}`];

    document.getElementById("sim-area-val").textContent = `${simArea.toLocaleString("pt-PT")} m²`;
    document.getElementById("sim-breakdown").textContent = `${simArea.toLocaleString("pt-PT")} m² · ${formatPrice(rateAoa)}/m²`;
    document.getElementById("sim-timeline").textContent = `${minMo}–${maxMo} ${dict.monthsLabel}`;
    document.getElementById("attached-sim").textContent = `${typeLabel} · ${simArea} m² · ${formatPrice(targetAoa)}`;
    if (simMeterEl) {
        const pct = Math.min(100, Math.max(10, (targetAoa / 900000000) * 100));
        simMeterEl.style.width = `${pct.toFixed(1)}%`;
    }

    if (estimatorTween) {
        estimatorTween.kill();
        estimatorTween = null;
    }

    if (animateNumber && window.gsap && !reducedMotion) {
        const state = { val: displayedAoa };
        estimatorTween = gsap.to(state, {
            val: targetAoa,
            duration: 0.36,
            ease: "power2.out",
            onUpdate: () => {
                displayedAoa = state.val;
                simTotalEl.textContent = formatPrice(state.val);
            },
            onComplete: () => {
                displayedAoa = targetAoa;
                simTotalEl.textContent = formatPrice(targetAoa);
                estimatorTween = null;
            },
        });
    } else {
        displayedAoa = targetAoa;
        simTotalEl.textContent = formatPrice(targetAoa);
    }
}

document.querySelectorAll("#sim-type-bar .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        simType = btn.dataset.type;
        document.querySelectorAll("#sim-type-bar .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateEstimator(true);
    });
});
document.querySelectorAll("#sim-finish-bar .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        simMult = Number(btn.dataset.mult);
        document.querySelectorAll("#sim-finish-bar .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateEstimator(true);
    });
});
simAreaInput.addEventListener("input", () => { simArea = Number(simAreaInput.value); updateEstimator(false); });

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; updateEstimator(false); }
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
    document.querySelectorAll("[data-suffix-en]").forEach((el) => {
        const sfx = lang === "en" ? el.dataset.suffixEn : el.dataset.suffix;
        el.textContent = `${el.dataset.count}${sfx}`;
    });
    updateEstimator(false);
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
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 1.02;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => { if (el.getBoundingClientRect().top + window.scrollY <= limitY || t.contains(el)) el.classList.add("is-visible"); });
    }
    setTimeout(revealInView, 150);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        closeDrawer();
        if (href && href.startsWith("#")) {
            e.preventDefault();
            revealTargetSection(href);
            const target = document.querySelector(href);
            if (target) { history.replaceState(null, "", href); requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" })); }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });
window.addEventListener("resize", () => { if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);

/* GSAP + ScrollTrigger Engineering Motion Engine */
(function initVanguardMotion() {
    if (reducedMotion || !window.gsap) {
        const ph = document.getElementById("phases-line-fill");
        if (ph) ph.style.width = "100%";
        return;
    }
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (window.Lenis && finePointer) {
        lenis = new Lenis({ duration: 1.0, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hasAttribute("data-drawer-close")) return;
        a.addEventListener("click", (e) => {
            const hash = a.getAttribute("href");
            if (hash === "#top" || hash === "#hero") {
                e.preventDefault();
                if (lenis) {
                    lenis.scrollTo(0, { duration: 0.75, force: true });
                    setTimeout(() => { if (window.scrollY > 60) window.scrollTo(0, 0); }, 850);
                } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
                history.replaceState(null, "", "#hero");
                return;
            }
            const target = hash && hash !== "#" ? document.querySelector(hash) : null;
            if (target) {
                revealTargetSection(hash);
                if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -64, duration: 0.85 }); history.replaceState(null, "", hash); }
            }
        });
    });

    const phLine = document.getElementById("phases-line-fill");
    if (phLine) {
        gsap.to(phLine, {
            width: "100%",
            ease: "none",
            scrollTrigger: { trigger: ".phases-wrap", start: "top 80%", end: "bottom 55%", scrub: 0.6 },
        });
    }

    document.querySelectorAll("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count) || 0;
        const obj = { n: 0 };
        ScrollTrigger.create({
            trigger: el,
            start: "top 95%",
            once: true,
            onEnter: () => gsap.to(obj, {
                n: end,
                duration: 1.05,
                ease: "power2.out",
                onUpdate: () => {
                    const sfx = currentLang === "en" && el.dataset.suffixEn ? el.dataset.suffixEn : (el.dataset.suffix || "");
                    el.textContent = `${Math.round(obj.n)}${sfx}`;
                },
            }),
        });
    });
})();
