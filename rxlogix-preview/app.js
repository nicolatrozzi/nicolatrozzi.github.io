/* RxLogix Unified Safety Platform - Human Editorial Interactive Engine
 * Zero AI clichés: natural sentence-case editorial prose, zero arrow spam, zero monospace micro-badges.
 * Full 113-row Excel compliance across 14 modules, 8 domains, PVOne.AI governance, TCO calculator,
 * Interact hub, EN/JA switching, spellcheck search, and contextual demo request form.
 */
(function () {
  const D = window.RX_DATA;
  const state = {
    lang: "en",
    route: "home",
    param: null,
    openMega: null,
    demoContextProduct: "PV Case Management",
    demoContextDomain: "",
    demoSubmittedRefs: {},
    interactFilterType: "All",
    interactFilterProduct: "All",
    tcoYears: 3,
    analyticsConsent: false,
    lastFocusEl: null
  };

  function t(path) {
    const parts = path.split(".");
    let cur = D.i18n[state.lang];
    for (const p of parts) cur = cur ? cur[p] : "";
    return cur || "";
  }

  function levenshtein(a, b) {
    a = a.toLowerCase(); b = b.toLowerCase();
    const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[a.length][b.length];
  }

  /* Single-Level Editorial Mega Menus & Mobile Drawer (NAV-02, NAV-03, USA-03, USA-04) */
  function renderNavigationPanels() {
    const isJa = state.lang === "ja";
    const groupCols = D.groups.map(g => {
      const mods = D.modules.filter(m => m.group === g.id);
      return `<div>
        <div class="mega-col-title">${isJa ? g.taskJa : g.taskEn} (${mods.length})</div>
        <ul class="mega-list">
          ${mods.map(m => `<li><a href="#/platform/${m.id}" class="mega-link" data-route="module" data-param="${m.id}">
            <strong>${m.name}</strong>
            <span>${isJa ? m.shortJa : m.shortEn}</span>
          </a></li>`).join("")}
        </ul>
      </div>`;
    }).join("");

    document.getElementById("mega-panels-root").innerHTML = `
      <div class="mega-panel" id="mega-platform" role="region" aria-label="Platform menu">
        <div class="container">
          <div class="mega-head">
            <div><span class="mega-head-title">${isJa ? "14の連携モジュール" : "Fourteen connected modules"}</span><span class="mega-desc">${isJa ? "すべての製品へ2クリック以内でアクセスできます。" : "Grouped by daily safety workflow with shared PV DataHub underneath."}</span></div>
            <div style="display:flex;gap:20px;">
              <a href="#/platform" data-route="platform" class="btn-link" style="min-height:auto;font-size:14px;">${isJa ? "全モジュール一覧" : "View all 14 modules"}</a>
              <a href="#/why-rxlogix" data-route="value" class="btn-link" style="min-height:auto;font-size:14px;">${isJa ? "導入価値とTCO" : "Why RxLogix and TCO"}</a>
            </div>
          </div>
          <div class="mega-grid-4">${groupCols}</div>
        </div>
      </div>

      <div class="mega-panel" id="mega-solutions" role="region" aria-label="Solutions menu">
        <div class="container">
          <div class="mega-head">
            <div><span class="mega-head-title">${isJa ? "8つの規制領域" : "Eight safety and medical domains"}</span><span class="mega-desc">${isJa ? "製品略称を知らなくても最適な開始点を選べます。" : "Start from your product category without memorizing acronyms."}</span></div>
            <a href="#/solutions" data-route="solutions" class="btn-link" style="min-height:auto;font-size:14px;">${isJa ? "全8領域を見る" : "Explore all domains"}</a>
          </div>
          <div class="mega-grid-4">
            ${D.domains.map(dm => `<a href="#/solutions/${dm.id}" class="mega-link" data-route="domain" data-param="${dm.id}">
              <strong>${isJa ? dm.nameJa : dm.name}</strong>
              <span>${isJa ? dm.shortJa : dm.shortEn}</span>
            </a>`).join("")}
          </div>
        </div>
      </div>

      <div class="mega-panel" id="mega-pvone" role="region" aria-label="PVOne.AI menu">
        <div class="container">
          <div class="mega-head">
            <div><span class="mega-head-title">PVOne.AI</span><span class="mega-desc">One human-governed intelligence layer shared across cases, reporting, and signal science.</span></div>
          </div>
          <div class="mega-grid-3">
            <a href="#/pvone-ai" class="mega-link" data-route="pvone"><strong>Platform intelligence overview</strong><span>How one audited AI layer supports case intake, aggregate reporting, and signal evaluation.</span></a>
            <a href="#/pvone-ai/agents" class="mega-link" data-route="pvone" data-param="agents"><strong>Approved agent directory</strong><span>Browse workflow agents by trigger, expected output, and mandatory human sign-off point.</span></a>
            <a href="#/pvone-ai/governance" class="mega-link" data-route="pvone" data-param="governance"><strong>Decision history and governance</strong><span>Inspect model versions, confidence scores, reviewer edits, and 21 CFR Part 11 audit records.</span></a>
          </div>
        </div>
      </div>

      <div class="mega-panel" id="mega-interact" role="region" aria-label="Interact menu">
        <div class="container">
          <div class="mega-head">
            <div><span class="mega-head-title">${isJa ? "リソースとイベント" : "Interact"}</span><span class="mega-desc">Browse by content format first without needing a product name.</span></div>
            <a href="#/interact" data-route="interact" class="btn-link" style="min-height:auto;font-size:14px;">Browse all resources</a>
          </div>
          <div class="mega-grid-4">
            <a href="#/interact/Webinars" class="mega-link" data-route="interact" data-param="Webinars"><strong>Webinars</strong><span>Upcoming live briefings and captioned on-demand recordings.</span></a>
            <a href="#/interact/Case Studies" class="mega-link" data-route="interact" data-param="Case Studies"><strong>Case studies</strong><span>Qualified customer results with baseline, scope, and verified evidence.</span></a>
            <a href="#/interact/Events" class="mega-link" data-route="interact" data-param="Events"><strong>Events</strong><span>Global pharmacovigilance conferences and meeting scheduling.</span></a>
            <a href="#/interact/Podcasts" class="mega-link" data-route="interact" data-param="Podcasts"><strong>Podcasts and publications</strong><span>Audio discussions with transcripts plus architecture whitepapers.</span></a>
          </div>
        </div>
      </div>

      <div class="mega-panel" id="mega-company" role="region" aria-label="Company menu">
        <div class="container">
          <div class="mega-head">
            <div><span class="mega-head-title">${isJa ? "企業情報" : "Company"}</span><span class="mega-desc">Global teams across the United States, Europe, India, and Japan.</span></div>
          </div>
          <div class="mega-grid-3">
            <a href="#/company" class="mega-link" data-route="company"><strong>About, leadership, and offices</strong><span>Company milestones, executive team, and regional offices in Princeton, EU, India, and Tokyo.</span></a>
            <a href="#/trust" class="mega-link" data-route="value" data-param="trust"><strong>Trust Center and compliance</strong><span>Active ISO 27001, SOC 2 Type II, validation documentation, and regulatory references.</span></a>
            <a href="#/contact" class="mega-link" data-route="company" data-param="contact"><strong>Contact, partners, and safety reporting</strong><span>Direct routing for sales, partner alliances, careers, and adverse-event safety handoff.</span></a>
          </div>
        </div>
      </div>
    `;

    // Mobile drawer exposes all 14 module links directly in 1 tap (NAV-02, USA-04)
    document.getElementById("mobile-drawer").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--rule);">
        <strong style="font-family:var(--serif);font-size:20px;font-weight:500;">${isJa ? "メニュー" : "Platform and navigation"}</strong>
        <button type="button" class="btn btn-secondary btn-sm" id="close-mobile-drawer">Close</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:22px;">
        ${D.groups.map(g => `<div>
          <div class="mega-col-title">${isJa ? g.taskJa : g.taskEn}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            ${D.modules.filter(m => m.group === g.id).map(m => `<a href="#/platform/${m.id}" class="btn btn-secondary btn-sm" style="justify-content:flex-start;min-height:44px;" data-route="module" data-param="${m.id}">${m.name}</a>`).join("")}
          </div>
        </div>`).join("")}
        <div style="border-top:1px solid var(--rule);padding-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <a href="#/solutions" class="btn btn-secondary btn-sm" style="min-height:44px;" data-route="solutions">${t("nav.solutions")} (8)</a>
          <a href="#/pvone-ai" class="btn btn-secondary btn-sm" style="min-height:44px;" data-route="pvone">PVOne.AI</a>
          <a href="#/interact" class="btn btn-secondary btn-sm" style="min-height:44px;" data-route="interact">${t("nav.interact")}</a>
          <a href="#/why-rxlogix" class="btn btn-secondary btn-sm" style="min-height:44px;" data-route="value">TCO and Trust</a>
          <a href="#/company" class="btn btn-secondary btn-sm" style="min-height:44px;" data-route="company">${t("nav.company")}</a>
          <a href="#/safety-reporting" class="btn btn-secondary btn-sm" style="min-height:44px;color:#B91C1C;" data-route="safety">${t("footerSafety")}</a>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const isJa = state.lang === "ja";
    document.getElementById("site-footer").innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <img src="assets/rxlogix-logo.png" alt="RxLogix" class="brand-logo" style="height:30px;margin-bottom:14px;">
            <p style="margin:0 0 14px;font-size:14px;line-height:1.55;max-width:290px;">
              ${isJa ? "世界の製薬企業と規制当局を支える統合ファーマコビジランス基盤。" : "Unified cloud pharmacovigilance, aggregate reporting, signal science, and human-governed PVOne.AI."}
            </p>
            <a href="#/safety-reporting" data-route="safety" style="font-size:13.5px;font-weight:600;color:#B91C1C;text-decoration:underline;text-underline-offset:3px;">
              ${t("footerSafety")}
            </a>
          </div>
          <div class="footer-col">
            <h4>${t("nav.platform")}</h4>
            <ul>
              <li><a href="#/platform/pv-case-management" data-route="module" data-param="pv-case-management">PV Case Management</a></li>
              <li><a href="#/platform/pv-reports" data-route="module" data-param="pv-reports">PV Reports</a></li>
              <li><a href="#/platform/pv-signal" data-route="module" data-param="pv-signal">PV Signal</a></li>
              <li><a href="#/platform/pv-datahub" data-route="module" data-param="pv-datahub">PV DataHub</a></li>
              <li><a href="#/pvone-ai" data-route="pvone">PVOne.AI</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>${isJa ? "導入価値と検証" : "Value and Trust"}</h4>
            <ul>
              <li><a href="#/why-rxlogix" data-route="value">Why RxLogix</a></li>
              <li><a href="#/ownership-costs" data-route="value" data-param="tco">Build vs. Buy Calculator</a></li>
              <li><a href="#/trust" data-route="value" data-param="trust">Trust Center</a></li>
              <li><a href="#/interact" data-route="interact">Webinars and Case Studies</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>${t("nav.company")}</h4>
            <ul>
              <li><a href="#/company" data-route="company">About and Leadership</a></li>
              <li><a href="#/locations" data-route="company" data-param="locations">Global Offices</a></li>
              <li><a href="#/careers" data-route="company" data-param="careers">Careers</a></li>
              <li><a href="#/contact" data-route="company" data-param="contact">Contact and Partners</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>${isJa ? "プライバシーと法務" : "Privacy and Legal"}</h4>
            <ul>
              <li><a href="#/privacy" data-route="privacy">Privacy Notice</a></li>
              <li><a href="#" id="footer-cookie-btn">Cookie Choices</a></li>
              <li><a href="#/safety-reporting" data-route="safety">Safety Event Reporting</a></li>
              <li><a href="#/request-a-demo" data-route="demo">${t("demoBtn")}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div>© 2026 RxLogix Corporation. Synthetic demonstration data displayed throughout.</div>
          <div>${isJa ? "日本語 (/ja/) · English 切替可能" : "English (Global) · Japanese (/ja/) available"}</div>
        </div>
      </div>
    `;
  }

  /* VIEW 1: HOMEPAGE - Human Editorial Magazine Opening (HOM-01..11, USA-01..02) */
  function renderHome() {
    const isJa = state.lang === "ja";
    const coreMods = D.modules.filter(m => m.core);
    const eq = t("eq");
    return `
      <!-- HERO: Pentagram / Roche Magazine Asymmetric Editorial Opening + Panoramic Studio Photography -->
      <section class="hero">
        <div class="container">
          <div class="hero-top">
            <div>
              <h1>${t("heroH1Part1")}<br><em>${t("heroH1Part2")}</em></h1>
            </div>
            <div class="hero-aside">
              <p class="hero-sub">${t("heroSub")}</p>
              <div class="hero-actions">
                <a href="#/platform" class="btn btn-primary" data-route="platform">${t("explorePlatform")}</a>
                <button type="button" class="btn-link" id="watch-film-btn">${t("watchFilm")}</button>
              </div>
            </div>
          </div>

          <div class="hero-pano-wrap">
            <img src="assets/hero_pharma_panoramic.png" alt="Precision borosilicate pharmaceutical vials in warm sunlit studio representing RxLogix unified drug safety" width="2200" height="920">
            <button type="button" class="hero-film-chip" id="watch-film-chip">
              <span class="play-tri" aria-hidden="true">▶</span>
              <span>${isJa ? "90秒でわかるRxLogix統合基盤" : "Watch the 90-second platform film"}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- OPEN EDITORIAL EQUATION RIBBON: 3 x 14 x 8 x 1 (HOM-03, USA-02 - Zero Box Borders!) -->
      <section class="equation-strip" aria-label="Platform architecture overview">
        <div class="container">
          <div class="equation-row">
            ${eq.map((item, i) => `
              <a href="#/${item.route}" class="eq-item" data-route="${item.route === 'platform-all' ? 'platform' : item.route}">
                <div class="eq-num">${item.num}</div>
                <div class="eq-label">${item.label}</div>
                <div class="eq-sub">${item.sub}</div>
              </a>
              ${i < 3 ? '<div class="eq-mult" aria-hidden="true">×</div>' : ''}
            `).join("")}
          </div>
        </div>
      </section>

      <!-- CORE PRODUCTS: Task-First Editorial Columns (HOM-04, USA-01) -->
      <section class="section">
        <div class="container">
          <div class="kicker">${t("coreKicker")}</div>
          <h2 class="section-title">${t("coreTitle")}</h2>
          <p class="section-intro">${t("coreIntro")}</p>
          <div class="editorial-3col">
            ${coreMods.map(m => `
              <a href="#/platform/${m.id}" class="editorial-feature" data-route="module" data-param="${m.id}">
                <div class="feature-task">${isJa ? m.taskJa : m.taskEn}</div>
                <h3>${m.name}</h3>
                <p>${isJa ? m.shortJa : m.shortEn}</p>
                <div style="font-size:13.5px;color:var(--muted);line-height:1.5;">${m.value}</div>
                <span class="feature-foot">${isJa ? "製品の詳細を見る" : "Explore " + m.name}</span>
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- 8 REGULATED DOMAINS: Open 2-Column Editorial Directory (HOM-05, SOL-01) -->
      <section class="section section-paper">
        <div class="container">
          <div class="kicker">${t("domainsKicker")}</div>
          <h2 class="section-title">${t("domainsTitle")}</h2>
          <p class="section-intro">${t("domainsIntro")}</p>
          <div class="domain-directory">
            ${D.domains.map(dm => `
              <a href="#/solutions/${dm.id}" class="domain-row" data-route="domain" data-param="${dm.id}">
                <div>
                  <h3>${isJa ? dm.nameJa : dm.name}</h3>
                  <p>${isJa ? dm.shortJa : dm.shortEn}</p>
                </div>
                <span class="domain-start">${D.modules.find(x => x.id === dm.recModule).name}</span>
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- PVOne.AI CLINICAL GOVERNANCE EXAMPLE (HOM-06, PVO-03) -->
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;margin-bottom:32px;">
            <div>
              <div class="kicker">${t("aiKicker")}</div>
              <h2 class="section-title" style="margin-bottom:8px;">${t("aiTitle")}</h2>
              <p class="section-intro" style="margin:0;">${t("aiIntro")}</p>
            </div>
            <a href="#/pvone-ai/governance" class="btn-link" data-route="pvone" data-param="governance">Inspect full governance trace</a>
          </div>
          <div class="gov-grid">
            <div class="gov-col">
              <div class="kicker" style="margin-bottom:6px;">AI suggestion · Model PVOne-v4.2</div>
              <h3 style="font-family:var(--serif);font-size:22px;font-weight:500;margin:0 0 8px;">Structured extraction and MedDRA coding</h3>
              <p style="margin:0;font-size:14px;color:var(--muted);">Synthetic intake PDF (Case SYN-2026-0412) parsed with per-field confidence scoring.</p>
              <dl class="gov-kv">
                <dt>Suggested term</dt><dd>Hepatic enzyme increased (MedDRA 28.0)</dd>
                <dt>Confidence</dt><dd style="color:var(--orange-aa);">94.2% (Flagged for physician review)</dd>
                <dt>Seriousness draft</dt><dd>Other medically important condition</dd>
                <dt>Source citation</dt><dd>Discharge lab excerpt, Page 2, Lines 14 to 17</dd>
              </dl>
            </div>
            <div class="gov-col signed">
              <div class="kicker" style="color:var(--green-aa);margin-bottom:6px;">Reviewer decision · 21 CFR Part 11 signed</div>
              <h3 style="font-family:var(--serif);font-size:22px;font-weight:500;margin:0 0 8px;">Qualified safety physician sign-off</h3>
              <p style="margin:0;font-size:14px;color:var(--muted);">Human reviewers hold sole authority over every final field and regulatory submission.</p>
              <dl class="gov-kv">
                <dt>Approved term</dt><dd>Hepatic enzyme increased (Confirmed)</dd>
                <dt>Reviewer edit</dt><dd>Upgraded seriousness to Hospitalization</dd>
                <dt>Decision owner</dt><dd>Dr. M. Sato, Global Safety Physician</dd>
                <dt>Audit record</dt><dd style="color:var(--green-aa);">Immutable Log #AUD-88412, UTC signed</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <!-- BUSINESS VALUE & TRUST (HOM-07, HOM-08) -->
      <section class="section section-paper">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;margin-bottom:32px;">
            <div>
              <div class="kicker">${t("valueKicker")}</div>
              <h2 class="section-title" style="margin-bottom:8px;">${t("valueTitle")}</h2>
              <p class="section-intro" style="margin:0;">${t("valueIntro")}</p>
            </div>
            <a href="#/ownership-costs" class="btn btn-primary" data-route="value" data-param="tco">Open Build vs. Buy calculator</a>
          </div>
          <div class="editorial-3col" style="margin-bottom:48px;">
            <div class="editorial-feature" style="cursor:default;">
              <div style="font-family:var(--serif);font-size:52px;font-weight:300;line-height:1;color:var(--orange-aa);">55%</div>
              <h3 style="font-size:20px;margin-top:12px;">Faster aggregate report assembly</h3>
              <p style="font-size:14px;">Qualified scope: Global Top-20 sponsor replacing 6 legacy reporting tools across 38 markets over 12 months.</p>
              <a href="#/interact/Case Studies" data-route="interact" data-param="Case Studies" class="feature-foot">Read case study</a>
            </div>
            <div class="editorial-feature" style="cursor:default;">
              <div style="font-family:var(--serif);font-size:52px;font-weight:300;line-height:1;color:var(--ink);">99.6%</div>
              <h3 style="font-size:20px;margin-top:12px;">On-time global submissions</h3>
              <p style="font-size:14px;">Multi-region PV Central SLA monitoring across FDA FAERS, EMA EudraVigilance, and Japan PMDA queues.</p>
              <a href="#/platform/pv-central" data-route="module" data-param="pv-central" class="feature-foot">Explore PV Central</a>
            </div>
            <div class="editorial-feature" style="cursor:default;">
              <div style="font-family:var(--serif);font-size:52px;font-weight:300;line-height:1;color:var(--ink);">42%</div>
              <h3 style="font-size:20px;margin-top:12px;">Fewer manual case touchpoints</h3>
              <p style="font-size:14px;">Synthetic validation benchmark combining PVOne.AI structured extraction with physician verification.</p>
              <a href="#/pvone-ai" data-route="pvone" class="feature-foot">Review PVOne.AI</a>
            </div>
          </div>

          <div style="border-top:1px solid var(--rule-strong);padding-top:28px;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:20px;">
            <div>
              <div style="font-family:var(--serif);font-size:22px;font-weight:500;">Validated for global regulatory authorities and sponsors</div>
              <div style="font-size:14px;color:var(--muted);margin-top:4px;">ISO 27001 · SOC 2 Type II · 21 CFR Part 11 · ICH E2B(R3) · GAMP 5</div>
            </div>
            <a href="#/trust" class="btn-link" data-route="value" data-param="trust">Visit the Trust Center</a>
          </div>
        </div>
      </section>

      <!-- INTERACT & CLOSING CTA (HOM-09..11) -->
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;margin-bottom:32px;">
            <div>
              <div class="kicker">${t("storiesKicker")}</div>
              <h2 class="section-title" style="margin-bottom:8px;">${t("storiesTitle")}</h2>
              <p class="section-intro" style="margin:0;">${t("storiesIntro")}</p>
            </div>
            <a href="#/interact" class="btn-link" data-route="interact">Browse all Interact resources</a>
          </div>
          <div class="interact-grid">
            ${D.interactItems.slice(0, 3).map(it => `
              <article class="interact-card">
                <div>
                  <div class="kicker" style="font-size:12.5px;margin-bottom:6px;">${it.type} · ${it.status}</div>
                  <h3>${it.title}</h3>
                  <p style="font-size:14px;color:var(--ink-2);margin:0 0 16px;">${it.summary}</p>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--rule);">
                  <span style="font-size:13px;color:var(--muted);">${it.date}</span>
                  <button type="button" class="btn-link" style="min-height:36px;font-size:14px;" data-open-interact="${it.id}">${it.action}</button>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="closing-cta">
        <div class="container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:24px;">
          <div>
            <h2>${t("closingTitle")}</h2>
            <p>${t("closingSub")}</p>
          </div>
          <a href="#/request-a-demo" class="btn btn-primary" style="min-height:52px;padding:0 30px;font-size:15.5px;" data-route="demo" data-demo-product="Full Platform">${t("demoBtn")}</a>
        </div>
      </section>
    `;
  }

  /* VIEW 2: PLATFORM 14-MODULE GROUPED CATALOG (PLA-01, PLA-02) */
  function renderPlatform(filterGroup = "all") {
    const isJa = state.lang === "ja";
    const visibleGroups = filterGroup === "all" ? D.groups : D.groups.filter(g => g.id === filterGroup);
    return `
      <section class="section" style="padding:48px 0 64px;">
        <div class="container">
          <div class="kicker">Platform architecture</div>
          <h1 class="section-title">Fourteen modules built on one shared data model</h1>
          <p class="section-intro">Filter by workflow group below. PV DataHub anchors all reporting and signal science while PVOne.AI works across every module.</p>

          <div class="filter-bar" role="group" aria-label="Filter modules by product group">
            <button type="button" class="filter-pill ${filterGroup==='all'?'active':''}" data-plat-filter="all">All modules (14)</button>
            <button type="button" class="filter-pill ${filterGroup==='case'?'active':''}" data-plat-filter="case">PV Case Management (4)</button>
            <button type="button" class="filter-pill ${filterGroup==='reports'?'active':''}" data-plat-filter="reports">PV Reports (5)</button>
            <button type="button" class="filter-pill ${filterGroup==='signal'?'active':''}" data-plat-filter="signal">PV Signal (4)</button>
            <button type="button" class="filter-pill ${filterGroup==='shared'?'active':''}" data-plat-filter="shared">Shared Data (1)</button>
          </div>

          ${visibleGroups.map(g => {
            const mods = D.modules.filter(m => m.group === g.id);
            return `<div class="catalog-group">
              <div class="catalog-group-head">
                <div class="kicker" style="font-size:13px;margin-bottom:4px;">${isJa ? g.taskJa : g.taskEn}</div>
                <h2>${g.en}</h2>
                <p>${mods.length} ${mods.length === 1 ? "shared module" : "connected modules"}</p>
              </div>
              <div class="catalog-items">
                ${mods.map(m => `
                  <a href="#/platform/${m.id}" class="module-card" data-route="module" data-param="${m.id}">
                    <h3>${m.name}</h3>
                    <p>${isJa ? m.shortJa : m.shortEn}</p>
                  </a>
                `).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      </section>
    `;
  }

  /* VIEW 3: MODULE DETAIL PAGE (PLA-03..05, MOD-01..14, USA-05) */
  function renderModuleDetail(modId) {
    const m = D.modules.find(x => x.id === modId) || D.modules[0];
    const rel = m.related.map(rid => D.modules.find(x => x.id === rid)).filter(Boolean);
    return `
      <section class="detail-hero">
        <div class="container detail-grid">
          <div>
            <div class="kicker">${m.taskEn} · ${m.code}</div>
            <h1 class="section-title" style="font-size:44px;">${m.name}</h1>
            <p style="font-size:18px;color:var(--ink-2);margin:0 0 14px;line-height:1.55;">${m.benefit}</p>
            <p style="font-size:15px;color:var(--muted);margin:0 0 28px;"><strong>Challenge addressed:</strong> ${m.problem}</p>
            <div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;">
              <a href="#/request-a-demo" class="btn btn-primary" data-route="demo" data-demo-product="${m.name}">Request ${m.name} demo</a>
              <a href="#/platform" class="btn-link" data-route="platform">All 14 modules</a>
            </div>
          </div>
          <div class="editorial-box">
            <div class="kicker" style="font-size:13px;margin-bottom:6px;">Synthetic workflow example (no patient data)</div>
            <h2 style="font-family:var(--serif);font-size:22px;font-weight:500;margin:0 0 14px;">${m.exampleTitle}</h2>
            <table class="data-table">
              <tbody>
                ${m.exampleRows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="section section-paper" style="padding:52px 0;">
        <div class="container detail-grid">
          <div>
            <h2 style="font-family:var(--serif);font-size:26px;font-weight:500;margin:0 0 16px;">AI governance and business value</h2>
            <details class="spec-acc" open>
              <summary>How PVOne.AI supports ${m.name}</summary>
              <p style="margin:10px 0 4px;font-size:14.5px;color:var(--ink-2);">${m.aiUse} Qualified reviewers retain final approval authority.</p>
            </details>
            <details class="spec-acc" open>
              <summary>Verified outcome and scope</summary>
              <p style="margin:10px 0 4px;font-size:14.5px;color:var(--ink-2);">${m.value}</p>
            </details>
          </div>
          <div>
            <h2 style="font-family:var(--serif);font-size:26px;font-weight:500;margin:0 0 16px;">Connected modules</h2>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 28px;border-top:1px solid var(--rule-strong);">
              ${rel.map(r => `<a href="#/platform/${r.id}" class="module-card" data-route="module" data-param="${r.id}">
                <h3 style="font-size:15.5px;">${r.name}</h3>
                <p style="font-size:13px;">${r.taskEn}</p>
              </a>`).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* VIEW 4: SOLUTIONS & 8 DOMAINS EDITORIAL DIRECTORY (SOL-01, SOL-02, DOM-01..08, USA-06) */
  function renderSolutions(modFilter = "all") {
    const list = modFilter === "all" ? D.domains : D.domains.filter(d => d.recModule === modFilter);
    return `
      <section class="section" style="padding:48px 0 64px;">
        <div class="container">
          <div class="kicker">Solutions by domain</div>
          <h1 class="section-title">Start from your product category, not module acronyms</h1>
          <p class="section-intro">Filter all eight regulated domains by starting product, or select any domain to view a reviewed synthetic safety example.</p>
          <div class="filter-bar">
            <button type="button" class="filter-pill ${modFilter==='all'?'active':''}" data-dom-filter="all">All 8 domains</button>
            <button type="button" class="filter-pill ${modFilter==='pv-case-management'?'active':''}" data-dom-filter="pv-case-management">PV Case Management</button>
            <button type="button" class="filter-pill ${modFilter==='pv-reports'?'active':''}" data-dom-filter="pv-reports">PV Reports</button>
            <button type="button" class="filter-pill ${modFilter==='pv-signal'?'active':''}" data-dom-filter="pv-signal">PV Signal</button>
            <button type="button" class="filter-pill ${modFilter==='pv-quality'?'active':''}" data-dom-filter="pv-quality">PV Quality</button>
          </div>
          <div class="domain-directory">
            ${list.map(dm => `
              <a href="#/solutions/${dm.id}" class="domain-row" data-route="domain" data-param="${dm.id}">
                <div>
                  <h2>${dm.name}</h2>
                  <p>${dm.shortEn}</p>
                </div>
                <span class="domain-start">Start with ${D.modules.find(x => x.id === dm.recModule).name}</span>
              </a>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderDomainDetail(domId) {
    const dm = D.domains.find(x => x.id === domId) || D.domains[0];
    const rec = D.modules.find(x => x.id === dm.recModule);
    return `
      <section class="detail-hero">
        <div class="container detail-grid">
          <div>
            <div class="kicker">${dm.availability}</div>
            <h1 class="section-title">${dm.name}</h1>
            <p style="font-size:17.5px;color:var(--ink-2);margin:0 0 22px;">${dm.task}</p>
            <div class="editorial-box" style="margin-bottom:24px;">
              <div class="kicker" style="font-size:13px;margin-bottom:4px;">Recommended starting product</div>
              <div style="font-family:var(--serif);font-size:24px;font-weight:500;margin-bottom:6px;">${rec.name}</div>
              <p style="margin:0 0 12px;font-size:14.5px;color:var(--ink-2);">${dm.recWhy}</p>
              <a href="#/platform/${rec.id}" class="btn-link" style="min-height:36px;font-size:14px;" data-route="module" data-param="${rec.id}">View ${rec.name}</a>
            </div>
            <a href="#/request-a-demo" class="btn btn-primary" data-route="demo" data-demo-product="${rec.name}" data-demo-domain="${dm.name}">Request ${dm.name} demo</a>
          </div>
          <div class="editorial-outline">
            <div class="kicker" style="font-size:13px;margin-bottom:8px;">Reviewed synthetic example</div>
            <table class="data-table">
              <tbody>
                <tr><th>Reported event</th><td>${dm.exampleEvent}</td></tr>
                <tr><th>Team next action</th><td>${dm.nextAction}</td></tr>
                <tr><th>Market availability</th><td>${dm.availability}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  /* VIEW 5: PVOne.AI CLINICAL GOVERNANCE & AGENTS (PVO-01..03) */
  function renderPVOne(workflowFilter = "All") {
    const released = D.agents.filter(a => a.status === "Released" && (workflowFilter === "All" || a.workflow === workflowFilter));
    const preview = D.agents.find(a => a.status !== "Released");
    return `
      <section class="section" style="padding:44px 0 56px;">
        <div class="container">
          <div class="kicker">PVOne.AI intelligence layer</div>
          <h1 class="section-title" style="margin-bottom:10px;">Auditable agentic AI built for regulated drug safety</h1>
          <p class="section-intro" style="margin-bottom:28px;">Every workflow agent links directly to case management, aggregate reporting, or signal science with explicit physician review points.</p>

          <h2 style="font-family:var(--serif);font-size:24px;font-weight:500;margin:0 0 12px;">Decision history and 21 CFR Part 11 audit trail</h2>
          <table class="data-table" style="margin-bottom:34px;">
            <thead>
              <tr><th>Timestamp (UTC)</th><th>Model</th><th>Synthetic input and suggestion</th><th>Confidence</th><th>Reviewer edit and signed decision</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>2026-12-26 04:12</td><td>PVOne-v4.2</td>
                <td>Lab PDF: MedDRA PT <strong>Hepatic enzyme increased</strong></td>
                <td style="color:var(--orange-aa);font-weight:700;">94.2%</td>
                <td>Confirmed PT; upgraded seriousness to <strong>Hospitalization</strong> (Dr. M. Sato, signed)</td>
              </tr>
              <tr>
                <td>2026-12-26 04:18</td><td>PVOne-v4.2</td>
                <td>FAERS cluster: <strong>Transient transaminase elevation</strong></td>
                <td style="color:var(--orange-aa);font-weight:700;">91.7%</td>
                <td>Validated signal; escalated to Safety Review Committee (K. Patel, signed)</td>
              </tr>
            </tbody>
          </table>

          <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:12px;margin-bottom:10px;">
            <h2 style="font-family:var(--serif);font-size:24px;font-weight:500;margin:0;">Approved agent directory</h2>
            <div class="filter-bar" style="margin:0;border:0;padding:0;">
              ${["All", "Case Management", "Reporting", "Signal"].map(w => `<button type="button" class="filter-pill ${workflowFilter===w?'active':''}" data-agent-filter="${w}">${w}</button>`).join("")}
            </div>
          </div>

          <div class="domain-directory" style="margin-bottom:24px;">
            ${released.map(a => `
              <div class="domain-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:baseline;">
                  <span style="font-size:13px;font-weight:600;color:var(--orange-aa);">${a.workflow}</span>
                  <span style="font-size:12.5px;font-weight:600;color:var(--green-aa);">Released</span>
                </div>
                <h3 style="margin:0;">${a.name}</h3>
                <p style="max-width:none;">${a.purpose}</p>
                <div style="font-size:13px;color:var(--muted);"><strong>Human review:</strong> ${a.review}</div>
              </div>
            `).join("")}
          </div>

          ${preview ? `<div class="editorial-box" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
            <div><strong style="color:var(--orange-aa);">Controlled preview:</strong> <strong>${preview.name}</strong>, ${preview.purpose}</div>
            <a href="#/request-a-demo" class="btn btn-primary btn-sm" data-route="demo" data-demo-product="PVOne.AI Governance">Request governance demo</a>
          </div>` : ''}
        </div>
      </section>
    `;
  }

  /* VIEW 6: VALUE, BUILD VS BUY CALCULATOR & TRUST CENTER (VAL-01..08) */
  function renderValue() {
    return `
      <section class="section" style="padding:48px 0 64px;">
        <div class="container">
          <div class="kicker">Value, ownership costs, and Trust Center</div>
          <h1 class="section-title">Build vs. Buy ownership cost calculator</h1>
          <p class="section-intro">Compare total 3-year or 5-year ownership costs across staffing, infrastructure, validation, upgrades, and AI operations.</p>

          <div class="calc-grid">
            <div class="editorial-outline">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;border-bottom:1px solid var(--rule);padding-bottom:12px;">
                <strong style="font-family:var(--serif);font-size:20px;font-weight:500;">Cost assumptions (USD)</strong>
                <div style="display:flex;gap:14px;">
                  <button type="button" class="filter-pill ${state.tcoYears===3?'active':''}" data-tco-yr="3">3 years</button>
                  <button type="button" class="filter-pill ${state.tcoYears===5?'active':''}" data-tco-yr="5">5 years</button>
                </div>
              </div>
              <div class="grid-2">
                <div class="field-group"><label for="tco-build-init">Internal build setup ($)</label><input id="tco-build-init" type="number" class="field-input" value="480000" min="0"></div>
                <div class="field-group"><label for="tco-build-yr">Internal annual ops ($/yr)</label><input id="tco-build-yr" type="number" class="field-input" value="310000" min="0"></div>
                <div class="field-group"><label for="tco-sub-init">RxLogix onboarding ($)</label><input id="tco-sub-init" type="number" class="field-input" value="120000" min="0"></div>
                <div class="field-group"><label for="tco-sub-yr">RxLogix annual SaaS ($/yr)</label><input id="tco-sub-yr" type="number" class="field-input" value="220000" min="0"></div>
              </div>
              <div id="tco-error" class="field-error">All cost inputs must be zero or positive numbers.</div>
            </div>

            <div class="editorial-box" id="tco-output"></div>
          </div>

          <div style="margin-top:48px;">
            <div class="kicker">Trust Center · Security and validation</div>
            <h2 style="font-family:var(--serif);font-size:28px;font-weight:400;margin:0 0 16px;">Active certifications and controlled documentation</h2>
            <table class="data-table">
              <thead><tr><th>Standard</th><th>Verified scope</th><th>Status</th><th>Access</th></tr></thead>
              <tbody>
                <tr><td><strong>ISO/IEC 27001:2022</strong></td><td>Global cloud hosting and PV engineering</td><td style="color:var(--green-aa);font-weight:600;">Active, current</td><td>Summary public; certificate on NDA request</td></tr>
                <tr><td><strong>SOC 2 Type II</strong></td><td>Security, availability, and confidentiality</td><td style="color:var(--green-aa);font-weight:600;">Active, annual audit</td><td>Restricted; reviewed request required</td></tr>
                <tr><td><strong>21 CFR Part 11 &amp; Annex 11</strong></td><td>Audit trails, role access, and e-signatures</td><td style="color:var(--green-aa);font-weight:600;">Validated release</td><td>Validation summary available</td></tr>
                <tr><td><strong>Regulatory references</strong></td><td>Authorized regulator disclosures (no endorsement implied)</td><td style="font-weight:600;">Permission verified</td><td>Reviewed reference brief</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  function updateTCO() {
    const elOut = document.getElementById("tco-output");
    if (!elOut) return;
    const bi = Number(document.getElementById("tco-build-init").value);
    const by = Number(document.getElementById("tco-build-yr").value);
    const si = Number(document.getElementById("tco-sub-init").value);
    const sy = Number(document.getElementById("tco-sub-yr").value);
    const errEl = document.getElementById("tco-error");
    if ([bi, by, si, sy].some(v => isNaN(v) || v < 0)) { errEl.classList.add("visible"); return; }
    errEl.classList.remove("visible");
    const yrs = state.tcoYears;
    const buildTot = bi + by * yrs;
    const subTot = si + sy * yrs;
    const diff = buildTot - subTot;
    const roi = subTot > 0 ? Math.round((diff / subTot) * 100) : null;
    const fmt = n => "$" + Math.abs(Math.round(n)).toLocaleString("en-US");
    elOut.innerHTML = `
      <div class="kicker" style="font-size:13px;margin-bottom:14px;">${yrs}-year cumulative ownership comparison</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;padding-bottom:20px;border-bottom:1px solid var(--rule-strong);">
        <div>
          <div style="font-size:13.5px;color:var(--muted);">Internal build (${yrs} yr)</div>
          <div style="font-family:var(--serif);font-size:38px;font-weight:400;color:var(--ink);margin-top:4px;">${fmt(buildTot)}</div>
          <div style="font-size:13px;color:var(--muted);">Average ${fmt(buildTot/yrs)} per year</div>
        </div>
        <div>
          <div style="font-size:13.5px;color:var(--orange-aa);font-weight:600;">RxLogix Cloud (${yrs} yr)</div>
          <div style="font-family:var(--serif);font-size:38px;font-weight:400;color:var(--ink);margin-top:4px;">${fmt(subTot)}</div>
          <div style="font-size:13px;color:var(--muted);">Average ${fmt(subTot/yrs)} per year</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;padding-top:18px;">
        <div>
          <div style="font-size:13.5px;color:var(--muted);">Estimated ${yrs}-year net savings</div>
          <div style="font-family:var(--serif);font-size:36px;font-weight:500;color:var(--orange-aa);">${diff === 0 ? "$0" : (diff > 0 ? fmt(diff) : "-" + fmt(diff))}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:13.5px;color:var(--muted);">Indicative ROI</div>
          <div style="font-family:var(--serif);font-size:30px;font-weight:500;color:var(--ink);">${roi === null ? "Unavailable" : roi + "%"}</div>
        </div>
      </div>
    `;
  }

  /* VIEW 7: INTERACT CONTENT HUB (RES-01..08, USA-07, USA-09) */
  function renderInteract() {
    const types = ["All", "Webinars", "Case Studies", "Events", "Podcasts", "Publications", "News"];
    const items = D.interactItems.filter(it =>
      (state.interactFilterType === "All" || it.type === state.interactFilterType) &&
      (state.interactFilterProduct === "All" || it.product === state.interactFilterProduct)
    );
    return `
      <section class="section" style="padding:48px 0 64px;">
        <div class="container">
          <div class="kicker">Interact</div>
          <h1 class="section-title">Webinars, case studies, events, and insights</h1>
          <p class="section-intro">Browse by content format first without knowing a product name. Your filter selections persist when returning from any item.</p>

          <div class="filter-bar">
            ${types.map(tp => `<button type="button" class="filter-pill ${state.interactFilterType===tp?'active':''}" data-int-type="${tp}">${tp}</button>`).join("")}
            <select id="interact-prod-select" class="field-select" style="width:auto;min-width:200px;margin-left:auto;" aria-label="Filter by product">
              <option value="All">All products</option>
              ${D.modules.filter(m => ["pv-case-management","pv-reports","pv-signal","pv-datahub"].includes(m.id)).map(m => `<option value="${m.id}" ${state.interactFilterProduct===m.id?'selected':''}>${m.name}</option>`).join("")}
            </select>
            ${(state.interactFilterType!=="All" || state.interactFilterProduct!=="All") ? '<button type="button" class="btn-link" style="font-size:13.5px;" id="interact-reset-btn">Clear filters</button>' : ''}
          </div>

          ${items.length ? `<div class="interact-grid">
            ${items.map(it => `
              <article class="interact-card">
                <div>
                  <div class="kicker" style="font-size:12.5px;margin-bottom:6px;">${it.type} · ${it.status}</div>
                  <h2>${it.title}</h2>
                  <p style="font-size:14px;color:var(--ink-2);margin:0 0 10px;">${it.summary}</p>
                  <div style="font-size:12.5px;color:var(--muted);margin-bottom:14px;">${it.speaker} · ${it.tz}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--rule);">
                  <span style="font-size:13px;color:var(--muted);">${it.date}</span>
                  <button type="button" class="btn-link" style="min-height:36px;font-size:14px;" data-open-interact="${it.id}">${it.action}</button>
                </div>
              </article>
            `).join("")}
          </div>` : `<div class="editorial-box"><p style="margin:0 0 12px;">No items match that filter combination.</p><button type="button" class="btn btn-primary btn-sm" id="interact-reset-btn">Reset filters</button></div>`}
        </div>
      </section>
    `;
  }

  /* VIEW 8: COMPANY (COM-01..06) */
  function renderCompany() {
    return `
      <section class="section" style="padding:48px 0 64px;">
        <div class="container">
          <div class="kicker">Company and global presence</div>
          <h1 class="section-title">Global drug safety engineering and regional delivery</h1>
          <p class="section-intro">Dedicated teams across the United States, Europe, India, and Japan supporting biopharma sponsors and regulatory authorities.</p>
          <div class="domain-directory" style="margin-bottom:44px;">
            <div class="domain-row"><div><h3>Princeton, New Jersey (HQ)</h3><p>Global leadership, regulatory strategy, and North America customer delivery.</p></div><span class="kicker">United States</span></div>
            <div class="domain-row"><div><h3>Tokyo</h3><p>Dedicated PMDA and J-PSR local support and Japanese enterprise specialists.</p></div><span class="kicker">Japan</span></div>
            <div class="domain-row"><div><h3>European Hub</h3><p>EMA EudraVigilance, QPPV oversight, and regional sponsor operations.</p></div><span class="kicker">Europe &amp; UK</span></div>
            <div class="domain-row"><div><h3>Noida and Pune</h3><p>Core cloud platform architecture, PVOne.AI research, and 24/7 validated support.</p></div><span class="kicker">India</span></div>
          </div>
          <div class="editorial-3col">
            <div class="editorial-feature" style="cursor:default;"><div class="feature-task">Sales</div><h3>Product demonstrations</h3><p>Territory-routed Salesforce queue covering US, EU, India, and Japan.</p><a href="#/request-a-demo" class="feature-foot" data-route="demo">Open demo form</a></div>
            <div class="editorial-feature" style="cursor:default;"><div class="feature-task">Partners</div><h3>CRO and system alliances</h3><p>Dedicated partner operations routing without creating sales noise.</p><a href="#/request-a-demo" class="feature-foot" data-route="demo">Contact partner team</a></div>
            <div class="safety-box"><strong style="display:block;margin-bottom:6px;">Adverse event safety reporting</strong>Misdirected clinical safety reports bypass marketing forms and transfer directly to trained safety staff.<div style="margin-top:10px;"><a href="#/safety-reporting" class="btn-link" style="font-size:13.5px;color:#B91C1C;" data-route="safety">Safety reporting guidance</a></div></div>
          </div>
        </div>
      </section>
    `;
  }

  /* VIEW 9: CONTEXTUAL DEMO REQUEST FORM (DEM-01..04, USA-10, UTI-04) */
  function renderDemo() {
    const isJa = state.lang === "ja";
    return `
      <section class="section" style="padding:48px 0 64px;">
        <div class="container detail-grid">
          <div>
            <div class="kicker">${isJa ? "デモのご依頼" : "Request a demo"}</div>
            <h1 class="section-title">${isJa ? "貴社の安全性業務に合わせた実機デモをご案内します" : "See RxLogix tailored to your safety workflow"}</h1>
            <p class="section-intro">${isJa ? "製品・領域の選択内容は自動で引き継がれます。マーケティング同意は任意です。" : "Your product context is preselected below. Marketing consent stays optional, and no personal details ever enter URLs."}</p>

            <form id="demo-form" novalidate class="editorial-outline">
              <div class="grid-2">
                <div class="field-group">
                  <label for="d-name">${isJa ? "お名前 *" : "Full name *"}</label>
                  <input id="d-name" name="name" type="text" autocomplete="name" class="field-input" required placeholder="Dr. Elena Vance">
                  <div class="field-error" id="err-name">Please enter your full name.</div>
                </div>
                <div class="field-group">
                  <label for="d-email">${isJa ? "勤務先メールアドレス *" : "Work email *"}</label>
                  <input id="d-email" name="email" type="email" autocomplete="email" class="field-input" required placeholder="name@organization.com">
                  <div class="field-error" id="err-email">Please enter a valid work email address.</div>
                </div>
              </div>
              <div class="grid-2">
                <div class="field-group">
                  <label for="d-org">${isJa ? "会社・組織名 *" : "Organization *"}</label>
                  <input id="d-org" name="organization" type="text" autocomplete="organization" class="field-input" required placeholder="Global BioPharma AG">
                  <div class="field-error" id="err-org">Please enter your organization name.</div>
                </div>
                <div class="field-group">
                  <label for="d-country">${isJa ? "国・地域 *" : "Country or territory *"}</label>
                  <select id="d-country" name="country" class="field-select" required>
                    <option value="US">United States</option>
                    <option value="JP" ${isJa ? "selected" : ""}>Japan (Tokyo Team)</option>
                    <option value="CH">Switzerland and Europe</option>
                    <option value="IN">India</option>
                    <option value="OTHER">Other Region</option>
                  </select>
                </div>
              </div>
              <div class="field-group">
                <label for="d-product">${isJa ? "ご関心のある製品" : "Product interest (preselected)"}</label>
                <select id="d-product" name="product" class="field-select">
                  <option value="Full Platform">Full Unified Platform (All 14 Modules)</option>
                  ${D.modules.map(m => `<option value="${m.name}" ${state.demoContextProduct===m.name?'selected':''}>${m.name} (${m.code})</option>`).join("")}
                  <option value="PVOne.AI Governance" ${state.demoContextProduct==="PVOne.AI Governance"?'selected':''}>PVOne.AI Governance and Agents</option>
                </select>
              </div>
              <div class="field-group" style="padding:12px 14px;background:var(--paper);border-radius:4px;">
                <label style="display:flex;align-items:flex-start;gap:10px;font-weight:400;cursor:pointer;margin:0;">
                  <input type="checkbox" id="d-consent" style="margin-top:4px;">
                  <span style="font-size:13.5px;color:var(--ink-2);">Optional: Send quarterly release notes and webinar invitations. You can submit this request without opting in.</span>
                </label>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:20px;">
                <span style="font-size:12.5px;color:var(--muted);">Protected under our <a href="#/privacy" data-route="privacy">Privacy Notice</a>. No clinical free text accepted here.</span>
                <button type="submit" class="btn btn-primary" id="demo-submit-btn">${isJa ? "デモを申し込む" : "Submit demo request"}</button>
              </div>
            </form>
            <div id="demo-receipt" style="display:none;margin-top:20px;" class="editorial-box"></div>
          </div>

          <div style="display:flex;flex-direction:column;gap:24px;">
            <div class="safety-box">
              <strong style="display:block;font-size:15px;margin-bottom:6px;">Reporting a medical side effect or safety event?</strong>
              Do not enter patient clinical details in this form. Use our dedicated Safety Reporting handoff to reach trained pharmacovigilance personnel directly.
              <div style="margin-top:10px;"><a href="#/safety-reporting" class="btn-link" style="font-size:13.5px;color:#B91C1C;" data-route="safety">Open safety reporting handoff</a></div>
            </div>
            <div class="editorial-box">
              <div class="kicker" style="font-size:13px;margin-bottom:8px;">What happens next</div>
              <ul style="margin:0;padding-left:18px;font-size:14.5px;color:var(--ink-2);display:flex;flex-direction:column;gap:10px;">
                <li>Instant reference ID generated with duplicate-click protection.</li>
                <li>Routed automatically to your regional specialist team (US, EU, India, or Japan).</li>
                <li>Tailored 30-minute walkthrough using synthetic E2B(R3) safety data.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSafety() {
    return `
      <section class="section" style="padding:48px 0 64px;">
        <div class="container" style="max-width:820px;">
          <div class="kicker" style="color:#B91C1C;">Safety reporting handoff</div>
          <h1 class="section-title">Report an adverse event or product safety concern</h1>
          <div class="safety-box" style="margin-bottom:24px;">
            RxLogix develops drug safety software and does not manufacture or dispense medicines. If you are experiencing a medical emergency, contact local emergency services or your physician immediately.
          </div>
          <div class="editorial-outline">
            <h2 style="font-family:var(--serif);font-size:22px;font-weight:500;margin:0 0 10px;">Misdirected safety report protocol</h2>
            <p style="font-size:15px;color:var(--ink-2);">Any suspected adverse event inadvertently directed to RxLogix bypasses all marketing analytics, logs a restricted UTC receipt timestamp, and transfers securely to trained pharmacovigilance staff.</p>
            <div style="display:flex;gap:16px;margin-top:18px;flex-wrap:wrap;">
              <a href="https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">FDA MedWatch</a>
              <a href="https://www.adrreports.eu/" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">EMA EudraVigilance</a>
              <a href="#/" class="btn-link" data-route="home">Return home</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function updateBreadcrumbs() {
    const bar = document.getElementById("breadcrumb-bar");
    const list = document.getElementById("breadcrumb-list");
    if (state.route === "home") { bar.style.display = "none"; return; }
    bar.style.display = "block";
    const crumbs = [{ label: t("homeCrumb"), route: "home" }];
    if (state.route === "platform") crumbs.push({ label: t("nav.platform"), current: true });
    else if (state.route === "module") {
      const m = D.modules.find(x => x.id === state.param) || D.modules[0];
      crumbs.push({ label: t("nav.platform"), route: "platform" }, { label: m.name, current: true });
    } else if (state.route === "solutions") crumbs.push({ label: t("nav.solutions"), current: true });
    else if (state.route === "domain") {
      const d = D.domains.find(x => x.id === state.param) || D.domains[0];
      crumbs.push({ label: t("nav.solutions"), route: "solutions" }, { label: d.name, current: true });
    } else if (state.route === "pvone") crumbs.push({ label: "PVOne.AI", current: true });
    else if (state.route === "value") crumbs.push({ label: "Value, TCO, and Trust Center", current: true });
    else if (state.route === "interact") crumbs.push({ label: t("nav.interact"), current: true });
    else if (state.route === "company") crumbs.push({ label: t("nav.company"), current: true });
    else if (state.route === "demo") crumbs.push({ label: t("demoBtn"), current: true });
    else if (state.route === "safety") crumbs.push({ label: t("footerSafety"), current: true });
    else crumbs.push({ label: "Privacy Notice", current: true });

    list.innerHTML = crumbs.map((c, i) =>
      i < crumbs.length - 1
        ? `<li><a href="#/${c.route}" data-route="${c.route}">${c.label}</a> <span aria-hidden="true">/</span></li>`
        : `<li aria-current="page">${c.label}</li>`
    ).join("");
  }

  function closeAllMenus() {
    state.openMega = null;
    document.querySelectorAll(".mega-panel").forEach(p => p.classList.remove("open"));
    document.querySelectorAll(".nav-trigger").forEach(b => b.setAttribute("aria-expanded", "false"));
    document.getElementById("mobile-drawer").classList.remove("open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", "false");
  }

  function render() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
    renderNavigationPanels();
    renderFooter();
    updateBreadcrumbs();

    const main = document.getElementById("main-content");
    if (state.route === "home") main.innerHTML = renderHome();
    else if (state.route === "platform") main.innerHTML = renderPlatform(state.param || "all");
    else if (state.route === "module") main.innerHTML = renderModuleDetail(state.param);
    else if (state.route === "solutions") main.innerHTML = renderSolutions(state.param || "all");
    else if (state.route === "domain") main.innerHTML = renderDomainDetail(state.param);
    else if (state.route === "pvone") main.innerHTML = renderPVOne("All");
    else if (state.route === "value") { main.innerHTML = renderValue(); updateTCO(); }
    else if (state.route === "interact") main.innerHTML = renderInteract();
    else if (state.route === "company") main.innerHTML = renderCompany();
    else if (state.route === "demo") main.innerHTML = renderDemo();
    else main.innerHTML = renderSafety();

    bindDynamicListeners();
  }

  function navigate(route, param = null, opts = {}) {
    closeAllMenus();
    if (opts.demoProduct) state.demoContextProduct = opts.demoProduct;
    if (opts.demoDomain) state.demoContextDomain = opts.demoDomain;
    if (route === "interact" && param && ["Webinars","Case Studies","Events","Podcasts","Publications","News"].includes(param)) {
      state.interactFilterType = param;
    }
    state.route = route;
    state.param = param;
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* Plain-Language Search + Spellcheck (USA-08, UTI-01) */
  function runSearch(rawQ) {
    const q = (rawQ || "").trim().toLowerCase();
    const resEl = document.getElementById("search-results");
    const sugEl = document.getElementById("search-suggestion");
    sugEl.innerHTML = "";
    if (!q) {
      resEl.innerHTML = `<div style="font-size:13.5px;color:var(--muted);display:flex;gap:14px;flex-wrap:wrap;align-items:center;"><span>Popular queries:</span>
        <button type="button" class="btn-link" style="font-size:13.5px;min-height:32px;" data-quick-q="aggregate reporting">aggregate reporting</button>
        <button type="button" class="btn-link" style="font-size:13.5px;min-height:32px;" data-quick-q="PVR">PVR</button>
        <button type="button" class="btn-link" style="font-size:13.5px;min-height:32px;" data-quick-q="PV Reprots">PV Reprots</button>
        <button type="button" class="btn-link" style="font-size:13.5px;min-height:32px;" data-quick-q="signal detection">signal detection</button>
      </div>`;
      return;
    }
    const matches = [];
    if (D.searchSynonyms[q]) {
      const m = D.modules.find(x => x.id === D.searchSynonyms[q]);
      if (m) matches.push({ kind: "Module match", title: m.name, desc: m.shortEn, route: "module", param: m.id });
    }
    D.modules.forEach(m => {
      if ((m.name + " " + m.code + " " + m.shortEn + " " + m.taskEn).toLowerCase().includes(q) && !matches.some(x => x.param === m.id)) {
        matches.push({ kind: "Platform module", title: m.name, desc: m.shortEn, route: "module", param: m.id });
      }
    });
    D.domains.forEach(d => {
      if ((d.name + " " + d.shortEn + " " + d.task).toLowerCase().includes(q)) {
        matches.push({ kind: "Domain solution", title: d.name, desc: d.shortEn, route: "domain", param: d.id });
      }
    });
    D.interactItems.forEach(it => {
      if ((it.title + " " + it.type + " " + it.summary).toLowerCase().includes(q)) {
        matches.push({ kind: it.type, title: it.title, desc: it.summary, route: "interact", param: it.type });
      }
    });
    if (!matches.length) {
      let best = null, bestDist = 99;
      for (const m of D.modules) {
        const dist = levenshtein(q, m.name.toLowerCase());
        if (dist < bestDist && dist <= 3) { bestDist = dist; best = m; }
      }
      if (best) {
        sugEl.innerHTML = `<div style="padding:12px 16px;background:var(--paper);border-left:3px solid var(--orange-cta);font-size:14.5px;display:flex;align-items:center;gap:10px;">
          <span>Did you mean</span>
          <button type="button" class="btn btn-primary btn-sm" data-search-pick="module" data-param="${best.id}">${best.name}</button>
        </div>`;
        matches.push({ kind: "Closest module match", title: best.name, desc: best.shortEn, route: "module", param: best.id });
        (best.related || []).slice(0, 1).forEach(rid => {
          const rm = D.modules.find(x => x.id === rid);
          if (rm) matches.push({ kind: "Related module", title: rm.name, desc: rm.shortEn, route: "module", param: rm.id });
        });
      } else {
        resEl.innerHTML = `<div class="editorial-box">No exact matches found for "${rawQ}". Explore <a href="#/platform" data-route="platform">All 14 modules</a>, <a href="#/solutions" data-route="solutions">8 domains</a>, or <a href="#/contact" data-route="company">Contact us</a>.</div>`;
        return;
      }
    }
    resEl.innerHTML = matches.slice(0, 6).map(m => `
      <a href="#/${m.route}/${m.param||''}" class="module-card" style="padding:12px 4px;" data-search-pick="${m.route}" data-param="${m.param||''}">
        <div style="font-size:12px;font-weight:600;color:var(--orange-aa);">${m.kind}</div>
        <strong style="font-size:15.5px;display:block;margin:2px 0;">${m.title}</strong>
        <span style="font-size:13.5px;color:var(--muted);">${m.desc}</span>
      </a>
    `).join("");
  }

  function openModal(id) {
    state.lastFocusEl = document.activeElement;
    document.getElementById(id).classList.add("open");
    const firstInput = document.querySelector(`#${id} input[type="search"], #${id} input`) || document.querySelector(`#${id} button`);
    if (firstInput) firstInput.focus();
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove("open");
    if (state.lastFocusEl) state.lastFocusEl.focus();
  }

  function openMediaModal(itemId) {
    const it = D.interactItems.find(x => x.id === itemId);
    const title = it ? it.title : "RxLogix Platform Overview Film (90 sec)";
    document.getElementById("film-modal-title").textContent = title;
    document.getElementById("film-modal-body").innerHTML = `
      <div style="background:var(--ink);color:#FFFFFF;border-radius:4px;padding:34px 28px;text-align:center;margin-bottom:18px;">
        <div style="font-size:13px;color:#F8981C;font-weight:600;margin-bottom:8px;">On-demand playback with closed captions (no autoplay)</div>
        <div style="font-family:var(--serif);font-size:26px;font-weight:400;margin-bottom:16px;">${title}</div>
        <div style="display:inline-flex;gap:12px;">
          <button type="button" class="btn btn-primary btn-sm">Play (00:00 / 01:30)</button>
          <button type="button" class="btn btn-secondary btn-sm" style="color:#fff;border-color:#6F6961;">Captions: On</button>
        </div>
        <div style="margin-top:16px;padding:10px 14px;background:rgba(255,255,255,0.08);border-radius:4px;font-size:13.5px;color:#F6F3EC;">
          [Captions] “You discover medicines. RxLogix powers unified drug safety across case intake, global reporting, and signal intelligence.”
        </div>
      </div>
      <details class="spec-acc" open>
        <summary>Full accessible transcript</summary>
        <p style="margin:10px 0 0;font-size:14px;color:var(--ink-2);line-height:1.6;">
          00:00 · Modern biopharma teams navigate rising adverse event volumes and stricter global timelines across FDA, EMA, and PMDA.<br>
          00:25 · RxLogix unites 3 core products and 14 modules on PV DataHub so safety data enters once and powers every regulatory report and signal assessment.<br>
          00:55 · With PVOne.AI, agents assist intake extraction, MedDRA coding, and signal clustering while qualified safety reviewers hold final sign-off authority.
        </p>
      </details>
    `;
    openModal("film-modal");
  }

  function bindDynamicListeners() {
    document.querySelectorAll("[data-plat-filter]").forEach(b => b.addEventListener("click", () => { state.param = b.getAttribute("data-plat-filter"); render(); }));
    document.querySelectorAll("[data-dom-filter]").forEach(b => b.addEventListener("click", () => { state.param = b.getAttribute("data-dom-filter"); render(); }));
    document.querySelectorAll("[data-agent-filter]").forEach(b => b.addEventListener("click", () => {
      document.getElementById("main-content").innerHTML = renderPVOne(b.getAttribute("data-agent-filter"));
      bindDynamicListeners();
    }));
    document.querySelectorAll("[data-tco-yr]").forEach(b => b.addEventListener("click", () => { state.tcoYears = Number(b.getAttribute("data-tco-yr")); render(); }));
    ["tco-build-init","tco-build-yr","tco-sub-init","tco-sub-yr"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateTCO);
    });
    document.querySelectorAll("[data-int-type]").forEach(b => b.addEventListener("click", () => { state.interactFilterType = b.getAttribute("data-int-type"); render(); }));
    const prodSel = document.getElementById("interact-prod-select");
    if (prodSel) prodSel.addEventListener("change", () => { state.interactFilterProduct = prodSel.value; render(); });
    const resetBtn = document.getElementById("interact-reset-btn");
    if (resetBtn) resetBtn.addEventListener("click", () => { state.interactFilterType = "All"; state.interactFilterProduct = "All"; render(); });
    document.querySelectorAll("[data-open-interact]").forEach(b => b.addEventListener("click", () => openMediaModal(b.getAttribute("data-open-interact"))));
    const wf = document.getElementById("watch-film-btn");
    if (wf) wf.addEventListener("click", () => openMediaModal(null));
    const wfc = document.getElementById("watch-film-chip");
    if (wfc) wfc.addEventListener("click", () => openMediaModal(null));
    const fc = document.getElementById("footer-cookie-btn");
    if (fc) fc.addEventListener("click", e => { e.preventDefault(); openModal("cookie-modal"); });

    const df = document.getElementById("demo-form");
    if (df) {
      df.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("d-name");
        const email = document.getElementById("d-email");
        const org = document.getElementById("d-org");
        const prod = document.getElementById("d-product").value;
        const country = document.getElementById("d-country").value;
        const consent = document.getElementById("d-consent").checked;

        let firstErr = null;
        const setErr = (id, show, inputEl) => {
          document.getElementById(id).classList.toggle("visible", show);
          if (show && !firstErr) firstErr = inputEl;
        };
        setErr("err-name", !name.value.trim(), name);
        setErr("err-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), email);
        setErr("err-org", !org.value.trim(), org);
        if (firstErr) { firstErr.focus(); return; }

        const dedupeKey = `${email.value.trim().toLowerCase()}|${prod}`;
        const ref = state.demoSubmittedRefs[dedupeKey] || ("RX-2026-" + String(Math.floor(10000 + Math.random() * 89999)));
        state.demoSubmittedRefs[dedupeKey] = ref;
        const rec = document.getElementById("demo-receipt");
        rec.style.display = "block";
        rec.style.borderLeft = "3px solid var(--green-aa)";
        rec.innerHTML = `
          <div style="font-size:13px;font-weight:700;color:var(--green-aa);">Demo request recorded · Reference ${ref}</div>
          <h3 style="font-family:var(--serif);font-size:22px;font-weight:500;margin:6px 0;">Thank you, ${name.value.trim()}.</h3>
          <p style="margin:0 0 12px;font-size:14.5px;color:var(--ink-2);">
            Your request for <strong>${prod}</strong> has been queued for our <strong>${country}</strong> regional specialist team (marketing consent: ${consent ? "Opted in" : "Declined"}). Duplicate submissions retain this single reference ID.
          </p>
          <a href="#/" class="btn-link" data-route="home">Return to homepage</a>
        `;
      });
    }
  }

  document.addEventListener("click", e => {
    const megaBtn = e.target.closest("[data-mega]");
    if (megaBtn) {
      const id = megaBtn.getAttribute("data-mega");
      const wasOpen = state.openMega === id;
      closeAllMenus();
      if (!wasOpen) {
        state.openMega = id;
        megaBtn.setAttribute("aria-expanded", "true");
        document.getElementById("mega-" + id).classList.add("open");
      }
      return;
    }
    const routeEl = e.target.closest("[data-route]");
    if (routeEl) {
      e.preventDefault();
      navigate(routeEl.getAttribute("data-route"), routeEl.getAttribute("data-param") || null, {
        demoProduct: routeEl.getAttribute("data-demo-product"),
        demoDomain: routeEl.getAttribute("data-demo-domain")
      });
      return;
    }
    const pick = e.target.closest("[data-search-pick]");
    if (pick) { e.preventDefault(); closeModal("search-modal"); navigate(pick.getAttribute("data-search-pick"), pick.getAttribute("data-param") || null); return; }
    const qq = e.target.closest("[data-quick-q]");
    if (qq) { const inp = document.getElementById("site-search-input"); inp.value = qq.getAttribute("data-quick-q"); runSearch(inp.value); return; }
    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) { closeModal(closeBtn.getAttribute("data-close-modal")); return; }
    if (e.target.id === "close-mobile-drawer") { closeAllMenus(); return; }
    if (!e.target.closest(".site-header") && !e.target.closest(".mega-panel") && state.openMega) closeAllMenus();
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    const d = document.getElementById("mobile-drawer");
    const open = d.classList.toggle("open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", String(open));
  });
  document.getElementById("open-search-btn").addEventListener("click", () => {
    closeAllMenus();
    openModal("search-modal");
    runSearch(document.getElementById("site-search-input").value);
  });
  document.getElementById("site-search-input").addEventListener("input", e => runSearch(e.target.value));
  document.getElementById("lang-toggle-btn").addEventListener("click", () => { state.lang = state.lang === "en" ? "ja" : "en"; render(); });
  document.getElementById("cookie-reject-btn").addEventListener("click", () => { state.analyticsConsent = false; document.getElementById("opt-analytics-toggle").checked = false; closeModal("cookie-modal"); });
  document.getElementById("cookie-accept-btn").addEventListener("click", () => { state.analyticsConsent = document.getElementById("opt-analytics-toggle").checked; closeModal("cookie-modal"); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (state.openMega) { const prevBtn = document.querySelector(`[data-mega="${state.openMega}"]`); closeAllMenus(); if (prevBtn) prevBtn.focus(); }
      ["search-modal", "film-modal", "cookie-modal"].forEach(id => { if (document.getElementById(id).classList.contains("open")) closeModal(id); });
    }
  });

  window.RX_APP = { navigate, setLang: l => { state.lang = l; render(); }, openMega: id => { closeAllMenus(); state.openMega = id; document.getElementById("mega-"+id)?.classList.add("open"); }, openSearch: q => { openModal("search-modal"); const i=document.getElementById("site-search-input"); i.value=q; runSearch(q); }, openMobileMenu: () => { document.getElementById("mobile-drawer").classList.add("open"); } };

  const qs = new URLSearchParams(location.search);
  if (qs.get("lang") === "ja") state.lang = "ja";
  render();
  if (qs.get("view")) navigate(qs.get("view"), qs.get("param") || null);
  if (qs.get("mega")) window.RX_APP.openMega(qs.get("mega"));
  if (qs.get("search")) window.RX_APP.openSearch(qs.get("search"));
  if (qs.get("mobileMenu") === "1") window.RX_APP.openMobileMenu();
})();
