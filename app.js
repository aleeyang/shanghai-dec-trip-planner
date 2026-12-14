// Interactive Trip Planner App (Shanghai Dec 18-21, 2026)

let currentSort = 'smart';
let currentFilter = 'all';
let activeModalDest = null;
let activeDayIndex = 0;
let simState = {
  transportIdx: 0,
  hotelIdx: 0,
  addOptionalIdx: {}
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  renderChinaRouteMap();
  renderCards();
  bindControls();
  bindModalEvents();
});

// Compute default total for a destination (2 people, including 1x20kg checked bag!)
function getDefaultTotal(d) {
  const t = d.transportOptions[0];
  const h = d.hotelOptions[0];
  return t.priceForTwo + t.baggageFeeForTwo + t.localTransferForTwo + h.priceForThreeNights + d.baseFoodAndTicketsForTwo;
}

// Compute smart score: balances Cost-Performance (budget margin under 5K) + Travel Comfort (no red-eye, short duration) + Weather/Scenery
function getSmartScore(d) {
  const total = getDefaultTotal(d);
  const budgetScore = Math.max(0, Math.min(100, ((5200 - total) / 2200) * 100));
  return Math.round(d.comfortScore * 0.45 + budgetScore * 0.35 + d.sceneryScore * 0.20);
}

function getFilteredAndSorted() {
  let list = DESTINATIONS.filter(d => {
    if (currentFilter === 'snow') return d.tags.includes('snow');
    if (currentFilter === 'sunny') return d.tags.includes('sunny');
    if (currentFilter === 'sea') return d.tags.includes('sea');
    if (currentFilter === 'no-redeye') return !d.isRedEyeOrLong;
    return true;
  });

  list.sort((a, b) => {
    if (currentSort === 'price') return getDefaultTotal(a) - getDefaultTotal(b);
    if (currentSort === 'comfort') return b.comfortScore - a.comfortScore || getDefaultTotal(a) - getDefaultTotal(b);
    if (currentSort === 'scenery') return b.sceneryScore - a.sceneryScore || b.comfortScore - a.comfortScore;
    // 'smart' default: comfort + cost-performance (red-eye & long-train explicitly penalized to the back!)
    const penaltyA = a.isRedEyeOrLong ? -18 : 0;
    const penaltyB = b.isRedEyeOrLong ? -18 : 0;
    return (getSmartScore(b) + penaltyB) - (getSmartScore(a) + penaltyA);
  });

  return list;
}

// Render Interactive SVG Route Map from Shanghai
function renderChinaRouteMap() {
  const container = document.getElementById('china-route-map');
  const hoverBar = document.getElementById('map-hover-info');

  // Normalized SVG coords (viewBox 0 0 560 320), Shanghai hub at (405, 222)
  const hub = { x: 405, y: 222 };

  const arcs = DESTINATIONS.map(d => {
    const mx = (hub.x + d.mapPos.x) / 2;
    const my = (hub.y + d.mapPos.y) / 2 - 26;
    const color = d.tags.includes('snow') ? '#007aff' : '#ff9500';
    return `<path class="map-arc" data-id="${d.id}" d="M ${hub.x} ${hub.y} Q ${mx} ${my} ${d.mapPos.x} ${d.mapPos.y}" fill="none" stroke="${color}" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.6" />`;
  }).join('');

  const nodes = DESTINATIONS.map(d => {
    const color = d.tags.includes('snow') ? '#007aff' : '#ff9500';
    const labelOffsetX = d.mapPos.lx || 10;
    const labelOffsetY = d.mapPos.ly || 4;
    return `
      <g class="map-node" data-id="${d.id}" style="cursor:pointer;">
        <circle cx="${d.mapPos.x}" cy="${d.mapPos.y}" r="11" fill="${color}" opacity="0.18" />
        <circle cx="${d.mapPos.x}" cy="${d.mapPos.y}" r="5.5" fill="${color}" stroke="#ffffff" stroke-width="2" />
        <text x="${d.mapPos.x + labelOffsetX}" y="${d.mapPos.y + labelOffsetY}" font-size="11.5" font-weight="700" fill="#1e293b">${d.shortName}</text>
      </g>
    `;
  }).join('');

  container.innerHTML = `
    <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
      <!-- Subtle geographic grid -->
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" stroke-width="0.6"/>
        </pattern>
      </defs>
      <rect width="560" height="320" fill="url(#grid)" />
      <!-- Subtle region labels -->
      <text x="455" y="42" font-size="10" fill="#94a3b8" font-weight="600">东北冰雪区</text>
      <text x="320" y="95" font-size="10" fill="#94a3b8" font-weight="600">京津冀 / 环渤海</text>
      <text x="200" y="190" font-size="10" fill="#94a3b8" font-weight="600">中原 / 西北</text>
      <text x="105" y="255" font-size="10" fill="#94a3b8" font-weight="600">川西高原</text>
      ${arcs}
      ${nodes}
      <!-- Shanghai Hub -->
      <g>
        <circle cx="${hub.x}" cy="${hub.y}" r="14" fill="#ef4444" opacity="0.2" />
        <circle cx="${hub.x}" cy="${hub.y}" r="6.5" fill="#ef4444" stroke="#ffffff" stroke-width="2" />
        <text x="${hub.x + 11}" y="${hub.y + 4}" font-size="12" font-weight="800" fill="#dc2626">上海 (出发)</text>
      </g>
    </svg>
  `;

  container.querySelectorAll('.map-node').forEach(node => {
    const dest = DESTINATIONS.find(x => x.id === node.dataset.id);
    node.addEventListener('mouseenter', () => {
      const total = getDefaultTotal(dest);
      hoverBar.innerHTML = `<strong>${dest.name}</strong> · ${dest.weatherSummary} · ${dest.transportOptions[0].shortLabel} · <strong style="color:#2563eb">2人全包约 ¥${total.toLocaleString()}</strong>（点击查看路线）`;
    });
    node.addEventListener('click', () => openModal(dest.id));
  });
}

// Render 10 Destination Cards
function renderCards() {
  const grid = document.getElementById('cards-grid');
  const list = getFilteredAndSorted();

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;color:#64748b;">当前筛选条件下暂无目的地，请切换筛选标签。</div>`;
    return;
  }

  grid.innerHTML = list.map((d, index) => {
    const total = getDefaultTotal(d);
    const pct = Math.min(100, Math.round((total / 5000) * 100));
    const fillColor = total <= 3800 ? '#1d8348' : (total <= 4650 ? '#0071e3' : '#b25000');
    const comfortClass = d.comfortScore >= 85 ? 'comfort-good' : (d.comfortScore >= 70 ? 'comfort-mid' : 'comfort-warn');
    const t0 = d.transportOptions[0];

    return `
      <article class="dest-card" data-id="${d.id}">
        <div class="card-gallery">
          <span class="rank-badge ${index < 3 ? 'top3' : ''}">#${index + 1} 推荐</span>
          <span class="comfort-badge ${comfortClass}">${d.comfortBadge}</span>

          <div class="photo-main" onclick="openLightbox('${d.photos[0].url}', '${d.name} · ${d.photos[0].caption}')">
            <img src="${d.photos[0].url}" alt="${d.name}" loading="lazy" onerror="this.src='https://placehold.co/800x500/e2e8f0/475569?text=${encodeURIComponent(d.name)}'" />
            <span class="photo-source-tag">📷 ${d.photos[0].source}</span>
          </div>
          <div class="photo-sub" onclick="openLightbox('${d.photos[1].url}', '${d.name} · ${d.photos[1].caption}')">
            <img src="${d.photos[1].url}" alt="${d.photos[1].caption}" loading="lazy" onerror="this.src='https://placehold.co/400x250/e2e8f0/475569?text=${encodeURIComponent(d.shortName)}'" />
          </div>
          <div class="photo-sub" onclick="openLightbox('${d.photos[2].url}', '${d.name} · ${d.photos[2].caption}')">
            <img src="${d.photos[2].url}" alt="${d.photos[2].caption}" loading="lazy" onerror="this.src='https://placehold.co/400x250/e2e8f0/475569?text=${encodeURIComponent(d.shortName)}'" />
          </div>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <div>
              <h3>${d.name}<span class="card-province">${d.province}</span></h3>
            </div>
            <div class="price-block">
              <div class="price-total">¥${total.toLocaleString()}</div>
              <div class="price-sub">2人全包（含1件20kg托运）</div>
            </div>
          </div>

          <p class="card-tagline">${d.tagline}</p>

          <!-- Budget Meter -->
          <div class="budget-meter-wrap">
            <div class="budget-meter-label">
              <span>5K预算占用：${pct}%</span>
              <span style="color:${fillColor};font-weight:700;">结余 ¥${(5000 - total).toLocaleString()}</span>
            </div>
            <div class="budget-bar">
              <div class="budget-fill" style="width:${pct}%;background:${fillColor};"></div>
            </div>
          </div>

          <!-- 4-Day Weather -->
          <div class="weather-strip">
            ${d.weather.map(w => `
              <div class="w-day">
                <div class="w-date">${w.date}</div>
                <div class="w-cond">${w.icon} ${w.cond}</div>
                <div class="w-temp">${w.temp}</div>
              </div>
            `).join('')}
          </div>

          <!-- Transport Snapshot -->
          <div class="transport-box">
            <div class="transport-line">
              <span><strong>主推交通：</strong>${t0.name}</span>
              <span><strong>${t0.duration}</strong></span>
            </div>
            <div class="transport-line">
              <span style="color:#64748b;">${t0.schedule}</span>
              <span style="color:#059669;font-weight:700;">${t0.baggageNote}</span>
            </div>
          </div>

          <div class="card-footer">
            <div class="score-pills">
              <span class="score-pill">舒适度 ${d.comfortScore}</span>
              <span class="score-pill">风景 ${d.sceneryScore}</span>
            </div>
            <button class="btn-primary" onclick="openModal('${d.id}')">查看4天路线 & 预算试算 →</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Controls Binding
function bindControls() {
  document.querySelectorAll('#sort-controls .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sort-controls .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSort = btn.dataset.sort;
      renderCards();
    });
  });

  document.querySelectorAll('#filter-controls .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#filter-controls .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderCards();
    });
  });
}

// Modal & Interactive Route Planner
function openModal(destId) {
  activeModalDest = DESTINATIONS.find(d => d.id === destId);
  if (!activeModalDest) return;
  activeDayIndex = 0;
  simState = { transportIdx: 0, hotelIdx: 0, addOptionalIdx: {} };
  renderModalContent();
  document.getElementById('detail-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('detail-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function renderModalContent() {
  const d = activeModalDest;
  const body = document.getElementById('modal-body');

  const t = d.transportOptions[simState.transportIdx];
  const h = d.hotelOptions[simState.hotelIdx];
  const optionalExtra = (d.optionalAddons || []).reduce((acc, item, idx) => acc + (simState.addOptionalIdx[idx] ? item.priceForTwo : 0), 0);
  const grandTotal = t.priceForTwo + t.baggageFeeForTwo + t.localTransferForTwo + h.priceForThreeNights + d.baseFoodAndTicketsForTwo + optionalExtra;
  const diff = 5000 - grandTotal;
  const statusClass = diff >= 400 ? 'bb-ok' : (diff >= 0 ? 'bb-tight' : 'bb-over');
  const statusText = diff >= 0
    ? `✅ 符合 5K 预算要求！还剩 ¥${diff.toLocaleString()} 机动资金`
    : `⚠️ 超出 5K 预算 ¥${Math.abs(diff).toLocaleString()}，建议切回更经济的交通/住宿选项`;

  const day = d.itinerary[activeDayIndex];

  body.innerHTML = `
    <!-- Top 3 Real Photos -->
    <div class="modal-hero-photos">
      ${d.photos.map(p => `
        <div class="modal-hero-photo" onclick="openLightbox('${p.url}', '${d.name} · ${p.caption}')">
          <img src="${p.url}" alt="${p.caption}" />
          <div class="modal-hero-caption">📷 ${p.caption}（${p.source}）</div>
        </div>
      `).join('')}
    </div>

    <div class="modal-content-inner">
      <div class="modal-header-bar">
        <div>
          <h2>${d.name} · 4天3晚交互路线规划</h2>
          <p style="color:#64748b;font-size:13.5px;margin-top:4px;">${d.weatherSummary} · 穿衣建议：${d.packingTip}</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:12px;color:#64748b;">当前试算 2人全包总价</div>
          <div style="font-size:28px;font-weight:700;letter-spacing:-0.03em;color:${diff >= 0 ? '#1d1d1f' : '#d70015'};">¥${grandTotal.toLocaleString()}</div>
        </div>
      </div>

      <div class="modal-grid">
        <!-- Left: Interactive Day-by-Day Route Planner -->
        <div class="planner-panel">
          <div class="panel-title">
            <span>🗺️ 每日出行路线（点击切换日期）</span>
            <span style="font-size:12px;color:#64748b;font-weight:500;">${day.weatherBadge}</span>
          </div>

          <div class="day-tabs">
            ${d.itinerary.map((it, idx) => `
              <button class="day-tab ${idx === activeDayIndex ? 'active' : ''}" onclick="switchDay(${idx})">
                Day ${idx + 1} · ${it.dateShort}
              </button>
            `).join('')}
          </div>

          <div style="font-size:13px;font-weight:700;color:#1e293b;margin-bottom:10px;">
            📍 ${day.theme}
          </div>

          <div class="route-timeline">
            ${day.stops.map((s, idx) => `
              <div class="route-stop">
                <div class="stop-top">
                  <span class="stop-time">${s.time}</span>
                  <span class="stop-cost">${s.cost}</span>
                </div>
                <div class="stop-title">${s.title}</div>
                <div class="stop-desc">${s.desc}</div>
              </div>
              ${idx < day.stops.length - 1 && s.transitToNext ? `<div class="stop-transit">↓ ${s.transitToNext}</div>` : ''}
            `).join('')}
          </div>

          <div class="xhs-tips-box">
            <h4>📕 小红书 12月真实避坑 & 机位贴士</h4>
            <ul>
              ${d.xhsTips.map(tip => `<li>${tip}</li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- Right: Interactive 2-Person Budget Simulator -->
        <div class="budget-panel">
          <div class="panel-title">
            <span>🧮 2人实时预算试算器（含托运）</span>
          </div>

          <div class="sim-group">
            <span class="sim-label">1. 选择往返大交通（含 1 件 20kg 托运行李）</span>
            <div class="sim-options">
              ${d.transportOptions.map((opt, idx) => `
                <button class="sim-opt ${idx === simState.transportIdx ? 'selected' : ''}" onclick="selectTransport(${idx})">
                  <div>
                    <div style="font-weight:700;">${opt.name}</div>
                    <div style="font-size:11.5px;color:#64748b;">${opt.schedule} · ${opt.baggageNote}</div>
                  </div>
                  <div class="sim-opt-price">¥${(opt.priceForTwo + opt.baggageFeeForTwo).toLocaleString()}</div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="sim-group">
            <span class="sim-label">2. 选择 3晚住宿档次（1间双床/大床房）</span>
            <div class="sim-options">
              ${d.hotelOptions.map((opt, idx) => `
                <button class="sim-opt ${idx === simState.hotelIdx ? 'selected' : ''}" onclick="selectHotel(${idx})">
                  <div>
                    <div style="font-weight:700;">${opt.name}</div>
                    <div style="font-size:11.5px;color:#64748b;">${opt.area}</div>
                  </div>
                  <div class="sim-opt-price">¥${opt.priceForThreeNights.toLocaleString()}</div>
                </button>
              `).join('')}
            </div>
          </div>

          ${(d.optionalAddons && d.optionalAddons.length) ? `
            <div class="sim-group">
              <span class="sim-label">3. 可选加购体验（2人）</span>
              <div class="sim-options">
                ${d.optionalAddons.map((ad, idx) => `
                  <label class="sim-toggle">
                    <span>
                      <input type="checkbox" ${simState.addOptionalIdx[idx] ? 'checked' : ''} onchange="toggleAddon(${idx})" style="margin-right:6px;" />
                      ${ad.name}
                    </span>
                    <strong style="color:#2563eb;">+¥${ad.priceForTwo}</strong>
                  </label>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="budget-breakdown-list">
            <div class="bb-row"><span>2人往返机票/高铁</span><span>¥${t.priceForTwo.toLocaleString()}</span></div>
            <div class="bb-row"><span>托运行李额（至少1件20kg）</span><span>${t.baggageFeeForTwo === 0 ? '¥0（票价已含）' : '¥' + t.baggageFeeForTwo}</span></div>
            ${t.localTransferForTwo > 0 ? `<div class="bb-row"><span>城际接驳高铁/大巴（2人）</span><span>¥${t.localTransferForTwo}</span></div>` : ''}
            <div class="bb-row"><span>3晚酒店住宿（1间房）</span><span>¥${h.priceForThreeNights.toLocaleString()}</span></div>
            <div class="bb-row"><span>4天餐饮 + 门票 + 市内交通</span><span>¥${d.baseFoodAndTicketsForTwo.toLocaleString()}</span></div>
            ${optionalExtra > 0 ? `<div class="bb-row"><span>已选加购体验</span><span>¥${optionalExtra}</span></div>` : ''}
            <div class="bb-row"><span>2人总计</span><span>¥${grandTotal.toLocaleString()}</span></div>
          </div>

          <div class="bb-status ${statusClass}">${statusText}</div>
        </div>
      </div>
    </div>
  `;
}

function switchDay(idx) {
  activeDayIndex = idx;
  renderModalContent();
}

function selectTransport(idx) {
  simState.transportIdx = idx;
  renderModalContent();
}

function selectHotel(idx) {
  simState.hotelIdx = idx;
  renderModalContent();
}

function toggleAddon(idx) {
  simState.addOptionalIdx[idx] = !simState.addOptionalIdx[idx];
  renderModalContent();
}

// Lightbox
function openLightbox(url, caption) {
  document.getElementById('lightbox-img').src = url;
  document.getElementById('lightbox-caption').textContent = caption;
  document.getElementById('lightbox').classList.remove('hidden');
}

function bindModalEvents() {
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('detail-modal').addEventListener('click', (e) => {
    if (e.target.id === 'detail-modal') closeModal();
  });
  document.getElementById('lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox').classList.add('hidden');
  });
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') document.getElementById('lightbox').classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      document.getElementById('lightbox').classList.add('hidden');
    }
  });
}
