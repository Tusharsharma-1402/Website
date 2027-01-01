/**
 * Luma Studio — Reusable Interactive Budget-to-Leads Calculator
 * Lets clients slide their monthly budget (in ₹ INR or $ USD), pick their industry & strategy,
 * watch 3D growth pillars rise in real time, and see exact projected leads, conversions, CPL & ROI.
 */

import { CURRENCIES, STRATEGIES, INDUSTRIES, INDUSTRY_ORDER, calculateLeadForecast } from './data.js';
import { getIndustry, setIndustry, onIndustryChange, getCurrency, setCurrency, onCurrencyChange } from './shell.js';
import { mountLeadBarsScene } from './engine3d.js';

export function mountLeadCalculator(containerId) {
  const host = document.getElementById(containerId);
  if (!host) return null;

  let currency = getCurrency();
  let budget = CURRENCIES[currency].defaultBudget;
  let strategyId = 'balanced';

  host.innerHTML = `
    <div class="lead-calc-shell" id="lead-calculator-widget">
      <div class="lead-calc-grid">
        <!-- LEFT: INTERACTIVE BUDGET & STRATEGY CONTROLS -->
        <div class="lead-calc-controls">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <span class="kicker" style="margin-bottom:0.25rem;">Interactive Lead Estimator</span>
              <h3 class="title-md">Check leads for your budget</h3>
            </div>
            <div class="pill-switch" role="group" aria-label="Choose currency">
              <button type="button" class="pill-switch__btn ${currency === 'INR' ? 'is-active' : ''}" data-curr="INR" id="calc-curr-inr">₹ INR</button>
              <button type="button" class="pill-switch__btn ${currency === 'USD' ? 'is-active' : ''}" data-curr="USD" id="calc-curr-usd">$ USD</button>
            </div>
          </div>

          <!-- INDUSTRY SELECT INSIDE CALCULATOR -->
          <div class="field">
            <label for="calc-industry-select">Your Industry</label>
            <select id="calc-industry-select">
              ${INDUSTRY_ORDER.map((id) => `<option value="${id}">${INDUSTRIES[id].name} (${INDUSTRIES[id].shortSub})</option>`).join('')}
            </select>
          </div>

          <!-- MONTHLY BUDGET SLIDER -->
          <div>
            <div class="budget-readout-row">
              <label for="calc-budget-slider" style="font-size:0.86rem; font-weight:700; color:var(--ink-primary);">Monthly Marketing Budget</label>
              <span class="budget-amount-display" id="calc-budget-display">₹45,000<span style="font-size:0.9rem; font-weight:600; color:var(--ink-muted);">/mo</span></span>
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
                aria-label="Monthly Marketing Budget"
              />
              <div class="slider-ticks">
                <span id="calc-tick-min">₹10,000</span>
                <span id="calc-tick-mid">₹1,50,000</span>
                <span id="calc-tick-max">₹3,00,000</span>
              </div>
            </div>

            <!-- QUICK BUDGET PRESETS -->
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap; margin-top:0.75rem;" id="calc-quick-budgets"></div>
          </div>

          <!-- STRATEGY SELECTOR -->
          <div>
            <div style="font-size:0.84rem; font-weight:700; color:var(--ink-primary); margin-bottom:0.55rem;">Growth Approach</div>
            <div class="strategy-grid">
              ${Object.values(STRATEGIES)
                .map(
                  (st) => `
                <button type="button" class="strategy-btn ${st.id === strategyId ? 'is-active' : ''}" data-strategy="${st.id}" id="calc-strat-${st.id}">
                  <strong>${st.name}</strong>
                  <span>${st.desc}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- LIVE 3D GROWTH PILLARS -->
          <div class="calc-3d-mini" id="calc-3d-stage" aria-label="Interactive 3D lead growth pillars">
            <span class="canvas-hint" style="bottom:0.65rem; font-size:0.72rem;">Live 3D Growth Projection · Drag to Spin</span>
          </div>
        </div>

        <!-- RIGHT: LIVE PROJECTED LEADS & ROI OUTPUT -->
        <div class="lead-calc-results" aria-live="polite">
          <div style="display:flex; flex-direction:column; gap:1.1rem;">
            <div class="lead-hero-metric">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                <span style="font-size:0.82rem; font-weight:700; color:var(--ink-secondary);" id="calc-lead-unit">Estimated Monthly Admission Inquiries</span>
                <span class="status-pill status-pill--completed" id="calc-roi-badge">Est. 4.8× Potential Return</span>
              </div>
              <div class="lead-big-figure" id="calc-leads-range">174 – 242</div>
              <p class="small-muted" style="margin-top:0.3rem; font-size:0.84rem;" id="calc-leads-sub">
                Projected for <strong style="color:var(--ink-primary);">Education</strong> at ₹45,000/month
              </p>
            </div>

            <!-- 3 KEY NUMBERS -->
            <div class="lead-kpi-grid">
              <div class="lead-kpi-box">
                <strong id="calc-conversions">49 / mo</strong>
                <span id="calc-conversion-label">Campus Visits Booked</span>
              </div>
              <div class="lead-kpi-box">
                <strong id="calc-cpl">₹220</strong>
                <span>Est. Cost Per Lead</span>
              </div>
              <div class="lead-kpi-box">
                <strong id="calc-reach">9,800+</strong>
                <span>Monthly Local Reach</span>
              </div>
            </div>

            <!-- CHANNEL BREAKDOWN -->
            <div style="background:rgba(255,255,255,0.88); border:1px solid var(--line-subtle); border-radius:16px; padding:1rem 1.15rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:0.86rem;">Where Your Leads Come From</strong>
                <span class="small-muted" style="font-size:0.76rem;" id="calc-strat-label">Balanced Growth Mix</span>
              </div>
              <div class="channel-bar" aria-hidden="true">
                <div class="channel-seg--google" id="seg-google" style="width:42%;"></div>
                <div class="channel-seg--meta" id="seg-meta" style="width:35%;"></div>
                <div class="channel-seg--website" id="seg-website" style="width:23%;"></div>
              </div>
              <div class="channel-legend">
                <span><i class="legend-dot" style="background:var(--accent);"></i>Google Search: <strong id="leg-google">86</strong></span>
                <span><i class="legend-dot" style="background:#f59e0b;"></i>Instagram / Meta: <strong id="leg-meta">72</strong></span>
                <span><i class="legend-dot" style="background:#0f766e;"></i>Website &amp; Maps: <strong id="leg-website">47</strong></span>
              </div>
            </div>
          </div>

          <!-- SMART PACKAGE RECOMMENDATION + ACTION -->
          <div style="background:#ffffff; border:1px solid var(--line-subtle); border-radius:16px; padding:1.1rem 1.25rem; display:flex; flex-direction:column; gap:0.85rem; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <div>
                <span class="small-muted" style="font-size:0.75rem; font-weight:700;">Recommended Package for This Budget</span>
                <strong id="calc-rec-pkg" style="display:block; font-family:var(--font-display); font-size:1.1rem; color:var(--ink-primary);">Growth Package</strong>
              </div>
              <span class="status-pill status-pill--in_progress" id="calc-est-rev">Est. Pipeline: ₹22,05,000</span>
            </div>

            <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
              <a href="client-dashboard.html" class="btn btn--primary" id="calc-open-dash-btn" style="flex:1;">
                See Live Lead Dashboard &rarr;
              </a>
              <a href="contact.html" class="btn btn--secondary" id="calc-lock-budget-btn" style="flex:1;">
                Start With This Budget
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const bars3d = mountLeadBarsScene(document.getElementById('calc-3d-stage'), getIndustry());

  const slider = document.getElementById('calc-budget-slider');
  const indSelect = document.getElementById('calc-industry-select');

  function renderQuickPresets() {
    const cur = CURRENCIES[currency];
    const presets = currency === 'INR'
      ? [20000, 45000, 100000, 200000]
      : [500, 1500, 3500, 7500];

    const wrap = document.getElementById('calc-quick-budgets');
    wrap.innerHTML = presets
      .map(
        (val) => `
        <button type="button" class="soft-badge" data-quick-budget="${val}" style="cursor:pointer; font-size:0.75rem; padding:0.32rem 0.75rem; ${val === budget ? 'border-color:var(--accent); color:var(--accent-deep); background:var(--accent-soft);' : ''}">
          ${cur.format(val)}
        </button>
      `
      )
      .join('');

    wrap.querySelectorAll('[data-quick-budget]').forEach((btn) => {
      btn.addEventListener('click', () => {
        budget = Number(btn.getAttribute('data-quick-budget'));
        slider.value = String(budget);
        updateCalc();
      });
    });
  }

  function updateCalc() {
    const ind = getIndustry();
    const cur = CURRENCIES[currency];
    indSelect.value = ind.id;

    // Update slider bounds & fill track %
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
      `${f.budgetFormatted}<span style="font-size:0.9rem; font-weight:600; color:var(--ink-muted);">/mo</span>`;
    document.getElementById('calc-lead-unit').textContent = `Estimated Monthly ${ind.leadBenchmarks.leadUnit}`;
    document.getElementById('calc-leads-range').textContent = `${f.minLeads} – ${f.maxLeads}`;
    document.getElementById('calc-leads-sub').innerHTML =
      `Projected for <strong style="color:var(--ink-primary);">${ind.name}</strong> at ${f.budgetFormatted}/month`;
    document.getElementById('calc-roi-badge').textContent = `Est. ${f.roiText} Potential Return`;

    document.getElementById('calc-conversions').textContent = `${f.conversions} / mo`;
    document.getElementById('calc-conversion-label').textContent = ind.leadBenchmarks.conversionUnit;
    document.getElementById('calc-cpl').textContent = f.cplFormatted;
    document.getElementById('calc-reach').textContent = `${f.reach.toLocaleString('en-IN')}+`;

    document.getElementById('calc-strat-label').textContent = `${f.strategy.name} Mix`;
    document.getElementById('seg-google').style.width = `${f.mix.google}%`;
    document.getElementById('seg-meta').style.width = `${f.mix.meta}%`;
    document.getElementById('seg-website').style.width = `${f.mix.website}%`;
    document.getElementById('leg-google').textContent = `${f.channelLeads.google}`;
    document.getElementById('leg-meta').textContent = `${f.channelLeads.meta}`;
    document.getElementById('leg-website').textContent = `${f.channelLeads.website}`;

    document.getElementById('calc-rec-pkg').textContent = `${f.recommendedPkg.name} Package (${f.recommendedPkg.timeline})`;
    document.getElementById('calc-est-rev').textContent = `Est. Value: ${f.estRevenueFormatted}`;

    const dashUrl = `client-dashboard.html?industry=${ind.id}&package=${f.recommendedPkgId}&budget=${budget}&currency=${currency}`;
    const contactUrl = `contact.html?industry=${ind.id}&package=${f.recommendedPkgId}&budget=${budget}&currency=${currency}`;
    document.getElementById('calc-open-dash-btn').setAttribute('href', dashUrl);
    document.getElementById('calc-lock-budget-btn').setAttribute('href', contactUrl);

    renderQuickPresets();
    bars3d.update(ind.accentHex, ratio, f.mix);
  }

  // Event listeners
  slider.addEventListener('input', (e) => {
    budget = Number(e.target.value);
    updateCalc();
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
      updateCalc();
    });
  });

  host.querySelectorAll('[data-strategy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      strategyId = btn.getAttribute('data-strategy');
      host.querySelectorAll('[data-strategy]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-strategy') === strategyId));
      updateCalc();
    });
  });

  onIndustryChange(() => updateCalc());
  onCurrencyChange((c) => {
    if (c !== currency) {
      currency = c;
      budget = CURRENCIES[currency].defaultBudget;
      host.querySelectorAll('[data-curr]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-curr') === currency));
      updateCalc();
    }
  });

  updateCalc();
  return { updateCalc };
}
