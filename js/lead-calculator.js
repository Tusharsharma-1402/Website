/**
 * LUMA STUDIO — Transparent Budget-to-Leads Projector Component
 * Shows Low / Expected / High scenarios, clearly labels ALL outputs as projections,
 * explicitly separates Advertising Budget from Agency Fees, and tracks `calculator_used`.
 */

import { CURRENCIES, STRATEGIES, INDUSTRIES, INDUSTRY_ORDER, calculateLeadForecast, getPackagePrice } from './data.js';
import { getIndustry, setIndustry, onIndustryChange, getCurrency, setCurrency, onCurrencyChange } from './shell.js';
import { lazyMount3D } from './engine3d-loader.js';
import { trackEvent } from './analytics.js';
import { escapeHtml } from './security.js';

export function mountLeadCalculator(containerId) {
  const host = document.getElementById(containerId);
  if (!host) return null;

  let currency = getCurrency();
  let budget = CURRENCIES[currency].defaultBudget;
  let strategyId = 'balanced';
  let hasTrackedUse = false;

  host.innerHTML = `
    <div class="lead-calc-shell" id="lead-calculator-widget">
      <div class="lead-calc-grid">
        <!-- LEFT: BUDGET & ASSUMPTION CONTROLS -->
        <div class="lead-calc-controls">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <span class="kicker" style="margin-bottom:0.25rem;">Transparent Planning Tool</span>
              <h3 class="title-md">Lead &amp; Budget Projector</h3>
            </div>
            <div class="pill-switch" role="group" aria-label="Choose currency">
              <button type="button" class="pill-switch__btn ${currency === 'INR' ? 'is-active' : ''}" data-curr="INR" id="calc-curr-inr">₹ INR</button>
              <button type="button" class="pill-switch__btn ${currency === 'USD' ? 'is-active' : ''}" data-curr="USD" id="calc-curr-usd">$ USD</button>
            </div>
          </div>

          <div class="field">
            <label for="calc-industry-select">Industry</label>
            <select id="calc-industry-select">
              ${INDUSTRY_ORDER.map((id) => `<option value="${id}">${escapeHtml(INDUSTRIES[id].name)} (${escapeHtml(INDUSTRIES[id].shortSub)})</option>`).join('')}
            </select>
          </div>

          <div>
            <div class="budget-readout-row">
              <label for="calc-budget-slider" style="font-size:0.86rem; font-weight:700; color:var(--ink-primary);">Monthly Advertising Budget (Media Spend)</label>
              <span class="budget-amount-display" id="calc-budget-display">₹50,000<span style="font-size:0.9rem; font-weight:600; color:var(--ink-muted);">/mo</span></span>
            </div>

            <div class="budget-slider-wrap">
              <input
                type="range"
                class="budget-slider"
                id="calc-budget-slider"
                min="${CURRENCIES[currency].minBudget}"
                max="${CURRENCIES[currency].maxBudget}"
                step="${CURRENCIES[currency].step}"
                value="${budget}"
                aria-label="Monthly Advertising Budget"
              />
              <div class="slider-ticks">
                <span id="calc-tick-min">₹15,000</span>
                <span id="calc-tick-mid">₹1,57,500</span>
                <span id="calc-tick-max">₹3,00,000</span>
              </div>
            </div>

            <div style="display:flex; gap:0.45rem; flex-wrap:wrap; margin-top:0.75rem;" id="calc-quick-budgets"></div>
          </div>

          <div>
            <div style="font-size:0.84rem; font-weight:700; color:var(--ink-primary); margin-bottom:0.55rem;">Channel Approach</div>
            <div class="strategy-grid">
              ${Object.values(STRATEGIES)
                .map(
                  (st) => `
                <button type="button" class="strategy-btn ${st.id === strategyId ? 'is-active' : ''}" data-strategy="${st.id}" id="calc-strat-${st.id}">
                  <strong>${escapeHtml(st.name)}</strong>
                  <span>${escapeHtml(st.desc)}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="calc-3d-mini" id="calc-3d-stage" aria-label="Illustrative 3D scenario bar visual">
            <span class="canvas-hint" style="bottom:0.65rem; font-size:0.72rem;">Illustrative 3D Projection Visual · Drag to Spin</span>
          </div>
        </div>

        <!-- RIGHT: LOW / EXPECTED / HIGH SCENARIOS + TRANSPARENT DISCLOSURE -->
        <div class="lead-calc-results" aria-live="polite">
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <div class="projection-banner">
              <strong>Illustrative Projection Only — Not a Guarantee</strong>
              <span>Advertising budget is paid directly to ad platforms (Google/Meta) and is separate from Luma Studio agency package fees. Actual results vary by offer, market competition, and sales follow-up.</span>
            </div>

            <!-- ASSUMED INPUTS -->
            <div class="lead-kpi-grid" style="grid-template-columns:repeat(2, minmax(0, 1fr));">
              <div class="lead-kpi-box">
                <strong id="calc-assumed-cpl">₹260</strong>
                <span>Assumed Baseline Cost Per Lead</span>
              </div>
              <div class="lead-kpi-box">
                <strong id="calc-assumed-conv">22%</strong>
                <span>Assumed Enquiry Conversion Rate</span>
              </div>
            </div>

            <!-- 3 EXPLICIT SCENARIOS: LOW / EXPECTED / HIGH -->
            <div class="scenario-grid" id="calc-scenarios-grid">
              <div class="scenario-card" id="scen-low">
                <span class="scenario-label">Low Scenario</span>
                <strong class="scenario-num" id="scen-low-leads">147</strong>
                <span class="small-muted" id="scen-low-meta">~26 qualified · ₹338 CPL</span>
              </div>
              <div class="scenario-card scenario-card--featured" id="scen-expected">
                <span class="scenario-label">Expected Scenario</span>
                <strong class="scenario-num" id="scen-exp-leads">192</strong>
                <span class="small-muted" id="scen-exp-meta">~42 qualified · ₹260 CPL</span>
              </div>
              <div class="scenario-card" id="scen-high">
                <span class="scenario-label">High Scenario</span>
                <strong class="scenario-num" id="scen-high-leads">246</strong>
                <span class="small-muted" id="scen-high-meta">~65 qualified · ₹203 CPL</span>
              </div>
            </div>

            <p class="small-muted" style="font-size:0.82rem;" id="calc-unit-explainer">
              Projected monthly <strong>Admission Enquiries</strong> and possible <strong>Qualified Visit / Counselling Requests</strong> for Education.
            </p>

            <!-- CHANNEL ALLOCATION MIX -->
            <div style="background:rgba(255,255,255,0.9); border:1px solid var(--line-subtle); border-radius:16px; padding:0.95rem 1.1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:0.84rem;">Suggested Channel Allocation</strong>
                <span class="small-muted" style="font-size:0.75rem;" id="calc-strat-label">Balanced Funnel</span>
              </div>
              <div class="channel-bar" aria-hidden="true">
                <div class="channel-seg--google" id="seg-google" style="width:42%;"></div>
                <div class="channel-seg--meta" id="seg-meta" style="width:36%;"></div>
                <div class="channel-seg--website" id="seg-website" style="width:22%;"></div>
              </div>
              <div class="channel-legend">
                <span><i class="legend-dot" style="background:var(--accent);"></i>Google Search: <strong id="leg-google">42%</strong></span>
                <span><i class="legend-dot" style="background:#f59e0b;"></i>Meta / Instagram: <strong id="leg-meta">36%</strong></span>
                <span><i class="legend-dot" style="background:#0f766e;"></i>Website &amp; SEO: <strong id="leg-website">22%</strong></span>
              </div>
            </div>
          </div>

          <!-- SUGGESTED AGENCY PACKAGE (SEPARATE FROM AD SPEND) -->
          <div style="background:#ffffff; border:1px solid var(--line-subtle); border-radius:16px; padding:1.05rem 1.2rem; display:flex; flex-direction:column; gap:0.8rem; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <div>
                <span class="small-muted" style="font-size:0.74rem; font-weight:700;">Suggested Agency Build Package (Separate from Ad Spend)</span>
                <strong id="calc-rec-pkg" style="display:block; font-family:var(--font-display); font-size:1.08rem; color:var(--ink-primary);">Growth Package — ₹59,999</strong>
              </div>
              <span class="status-pill status-pill--in_progress" id="calc-rec-time">4–5 Weeks</span>
            </div>

            <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
              <a href="contact.html" class="btn btn--primary" id="calc-lock-budget-btn" style="flex:1;">
                Request Quotation With This Plan &rarr;
              </a>
              <a href="client-dashboard.html" class="btn btn--secondary" id="calc-open-demo-btn" style="flex:1;">
                Explore Portal Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const bars3d = lazyMount3D(document.getElementById('calc-3d-stage'), 'mountLeadBarsScene', () => [getIndustry()]);

  const slider = document.getElementById('calc-budget-slider');
  const indSelect = document.getElementById('calc-industry-select');

  function renderQuickPresets() {
    const cur = CURRENCIES[currency];
    const presets = currency === 'INR' ? [25000, 50000, 100000, 200000] : [500, 1500, 3500, 7500];
    const wrap = document.getElementById('calc-quick-budgets');
    wrap.innerHTML = presets
      .map(
        (val) => `
        <button type="button" class="soft-badge" data-quick-budget="${val}" style="cursor:pointer; font-size:0.75rem; padding:0.32rem 0.75rem; ${val === budget ? 'border-color:var(--accent); color:var(--accent-deep); background:var(--accent-soft);' : ''}">
          ${escapeHtml(cur.format(val))}
        </button>
      `
      )
      .join('');

    wrap.querySelectorAll('[data-quick-budget]').forEach((btn) => {
      btn.addEventListener('click', () => {
        budget = Number(btn.getAttribute('data-quick-budget'));
        slider.value = String(budget);
        updateCalc(true);
      });
    });
  }

  function updateCalc(userInteracted = false) {
    const ind = getIndustry();
    const cur = CURRENCIES[currency];
    indSelect.value = ind.id;

    slider.min = String(cur.minBudget);
    slider.max = String(cur.maxBudget);
    slider.step = String(cur.step);
    budget = Math.max(cur.minBudget, Math.min(cur.maxBudget, budget));
    slider.value = String(budget);

    const ratio = (budget - cur.minBudget) / Math.max(1, cur.maxBudget - cur.minBudget);
    slider.style.setProperty('--fill', `${(ratio * 100).toFixed(1)}%`);

    document.getElementById('calc-tick-min').textContent = cur.format(cur.minBudget);
    document.getElementById('calc-tick-mid').textContent = cur.format(Math.round((cur.minBudget + cur.maxBudget) / 2));
    document.getElementById('calc-tick-max').textContent = cur.format(cur.maxBudget);

    const f = calculateLeadForecast(ind.id, budget, currency, strategyId);

    document.getElementById('calc-budget-display').innerHTML =
      `${escapeHtml(f.adBudgetFormatted)}<span style="font-size:0.9rem; font-weight:600; color:var(--ink-muted);">/mo</span>`;

    document.getElementById('calc-assumed-cpl').textContent = f.assumedCplFormatted;
    document.getElementById('calc-assumed-conv').textContent = f.assumedConvRatePercent;

    document.getElementById('scen-low-leads').textContent = String(f.scenarios.low.leads);
    document.getElementById('scen-low-meta').textContent = `~${f.scenarios.low.enquiries} enquiries · ${f.scenarios.low.cplFormatted} CPL`;

    document.getElementById('scen-exp-leads').textContent = String(f.scenarios.expected.leads);
    document.getElementById('scen-exp-meta').textContent = `~${f.scenarios.expected.enquiries} enquiries · ${f.scenarios.expected.cplFormatted} CPL`;

    document.getElementById('scen-high-leads').textContent = String(f.scenarios.high.leads);
    document.getElementById('scen-high-meta').textContent = `~${f.scenarios.high.enquiries} enquiries · ${f.scenarios.high.cplFormatted} CPL`;

    document.getElementById('calc-unit-explainer').innerHTML =
      `Illustrative monthly <strong>${escapeHtml(ind.planningAssumptions.leadUnit)}</strong> and possible <strong>${escapeHtml(ind.planningAssumptions.conversionUnit)}</strong> for ${escapeHtml(ind.name)}.`;

    document.getElementById('calc-strat-label').textContent = f.strategy.name;
    document.getElementById('seg-google').style.width = `${f.mix.google}%`;
    document.getElementById('seg-meta').style.width = `${f.mix.meta}%`;
    document.getElementById('seg-website').style.width = `${f.mix.website}%`;
    document.getElementById('leg-google').textContent = `${f.mix.google}%`;
    document.getElementById('leg-meta').textContent = `${f.mix.meta}%`;
    document.getElementById('leg-website').textContent = `${f.mix.website}%`;

    const pkgPrice = getPackagePrice(f.recommendedPkgId, currency);
    document.getElementById('calc-rec-pkg').textContent = `${f.recommendedPkg.name} Package — ${pkgPrice}`;
    document.getElementById('calc-rec-time').textContent = f.recommendedPkg.timeline;

    const contactUrl = `contact.html?industry=${ind.id}&package=${f.recommendedPkgId}&budget=${budget}&currency=${currency}`;
    document.getElementById('calc-lock-budget-btn').setAttribute('href', contactUrl);

    renderQuickPresets();
    bars3d.update(ind.accentHex, ratio, f.mix);

    if (userInteracted && !hasTrackedUse) {
      hasTrackedUse = true;
      trackEvent('calculator_used', { industry: ind.id, currency, budget, strategy: strategyId });
    }
  }

  slider.addEventListener('input', (e) => {
    budget = Number(e.target.value);
    updateCalc(true);
  });

  indSelect.addEventListener('change', (e) => {
    setIndustry(e.target.value);
  });

  host.querySelectorAll('[data-curr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextCurr = btn.getAttribute('data-curr');
      if (nextCurr === currency) return;
      currency = nextCurr;
      budget = CURRENCIES[currency].defaultBudget;
      setCurrency(currency);
      host.querySelectorAll('[data-curr]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-curr') === currency));
      updateCalc(true);
    });
  });

  host.querySelectorAll('[data-strategy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      strategyId = btn.getAttribute('data-strategy');
      host.querySelectorAll('[data-strategy]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-strategy') === strategyId));
      updateCalc(true);
    });
  });

  document.getElementById('calc-lock-budget-btn')?.addEventListener('click', () => {
    trackEvent('package_selected', { source: 'calculator', industry: getIndustry().id, budget, currency });
  });

  onIndustryChange(() => updateCalc(false));
  onCurrencyChange((c) => {
    if (c !== currency) {
      currency = c;
      budget = CURRENCIES[currency].defaultBudget;
      host.querySelectorAll('[data-curr]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-curr') === currency));
      updateCalc(false);
    }
  });

  updateCalc(false);
  return { updateCalc };
}
