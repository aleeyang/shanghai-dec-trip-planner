// Interactive Apple-style Trip Planner with Real Amap (高德) Leaflet Maps

let currentScope = 'domestic'; // 'domestic' | 'overseas' | 'all'
let currentSort = 'smart';
let currentFilter = 'all';
let maxBudgetFilter = 5000;
let compareIds = [];

let heroMap = null;
let heroLayerGroup = null;
let routeMap = null;
let routeMarkers = [];
let routeLayerGroup = null;

let activeModalDest = null;
let activeDayIndex = 0; // 0..3 for Day 1..4, or -1 for All 4 Days overview
let activeStopIdx = 0;
let simState = {
  transportIdx: 0,
  hotelIdx: 0,
  diningDelta: 0,
  addOptionalIdx: {}
};

let lightboxPhotos = [];
let lightboxIdx = 0;

// Amap (高德地图) Chinese Vector Tiles — 100% fast & accessible in Mainland China!
const AMAP_TILE_URL = 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}';

document.addEventListener('DOMContentLoaded', () => {
  initHeroChinaMap();
  renderCards();
  bindControls();
  bindModalEvents();
});

function getDefaultTotal(d) {
  const t = d.transportOptions[0];
  const h = d.hotelOptions[0];
  return t.priceForTwo + t.baggageFeeForTwo + t.localTransferForTwo + h.priceForThreeNights + d.baseFoodAndTicketsForTwo;
}

function getSmartScore(d) {
  const total = getDefaultTotal(d);
  const budgetScore = Math.max(0, Math.min(100, ((5200 - total) / 2200) * 100));
  return Math.round(d.comfortScore * 0.45 + budgetScore * 0.35 + d.sceneryScore * 0.20);
}

function getFilteredAndSorted() {
  let list = DESTINATIONS.filter(d => {
    if (currentScope !== 'all' && d.category !== currentScope) return false;
    const tot = getDefaultTotal(d);
    if (tot > maxBudgetFilter) return false;
    if (currentFilter === 'under5k') return tot <= 5000;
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
    const penaltyA = a.isRedEyeOrLong ? -18 : 0;
    const penaltyB = b.isRedEyeOrLong ? -18 : 0;
    return (getSmartScore(b) + penaltyB) - (getSmartScore(a) + penaltyA);
  });

  return list;
}

// 1. Real Interactive China / Asia-Europe Overview Map (Leaflet + Amap)
function initHeroChinaMap() {
  heroMap = L.map('china-route-map', {
    center: [35.5, 114.5],
    zoom: 4,
    scrollWheelZoom: false
  });

  L.tileLayer(AMAP_TILE_URL, {
    subdomains: ['1', '2', '3', '4'],
    attribution: '高德地图'
  }).addTo(heroMap);

  heroLayerGroup = L.layerGroup().addTo(heroMap);
  renderHeroMapMarkers();
}

function renderHeroMapMarkers() {
  if (!heroMap || !heroLayerGroup) return;
  heroLayerGroup.clearLayers();
  const hoverBar = document.getElementById('map-hover-info');

  const shIcon = L.divIcon({
    className: '',
    html: '<div class="city-pin hub">上海出发</div>',
    iconSize: [78, 30],
    iconAnchor: [39, 15]
  });
  L.marker(SHANGHAI_COORDS, { icon: shIcon, zIndexOffset: 500 }).addTo(heroLayerGroup);

  const visible = DESTINATIONS.filter(d => currentScope === 'all' || d.category === currentScope);
  const pts = [SHANGHAI_COORDS];

  visible.forEach(d => {
    const cObj = DEST_COORDS[d.id];
    if (!cObj) return;
    const c = cObj.center;
    pts.push(c);
    const total = getDefaultTotal(d);
    const isSnow = d.tags.includes('snow');

    L.polyline([SHANGHAI_COORDS, c], {
      color: d.category === 'overseas' ? '#af52de' : (isSnow ? '#0071e3' : '#e67e22'),
      weight: 1.8,
      opacity: 0.45,
      dashArray: '5 5'
    }).addTo(heroLayerGroup);

    const icon = L.divIcon({
      className: '',
      html: `<div class="city-pin ${isSnow ? 'snow' : 'sun'}">${d.shortName} ¥${(total / 1000).toFixed(1)}k</div>`,
      iconSize: [96, 30],
      iconAnchor: [48, 15]
    });

    const m = L.marker(c, { icon }).addTo(heroLayerGroup);
    m.on('mouseover', () => {
      hoverBar.innerHTML = `<strong>${d.name}</strong> &nbsp;·&nbsp; ${d.weatherSummary} &nbsp;·&nbsp; ${d.transportOptions[0].shortLabel} &nbsp;·&nbsp; <strong style="color:#0071e3">2人全包 ¥${total.toLocaleString()}</strong>`;
    });
    m.on('click', () => openModal(d.id));
  });

  if (currentScope === 'domestic') {
    heroMap.setView([35.0, 113.5], 4);
  } else {
    heroMap.setView([25.0, 92.0], 3);
  }
}

// 2. Render Destination Cards (Concise, Large Typography)
function renderCards() {
  const grid = document.getElementById('cards-grid');
  const list = getFilteredAndSorted();
  document.getElementById('result-count').textContent = `共 ${list.length} 个方案`;

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:56px;color:#6e6e73;font-size:17px;">当前筛选条件下暂无方案，请放宽预算滑块或切换筛选标签。</div>`;
    return;
  }

  grid.innerHTML = list.map((d, index) => {
    const total = getDefaultTotal(d);
    const comfortClass = d.comfortScore >= 85 ? 'comfort-good' : (d.comfortScore >= 70 ? 'comfort-mid' : 'comfort-warn');
    const t0 = d.transportOptions[0];
    const inCompare = compareIds.includes(d.id);

    return `
      <article class="dest-card" data-id="${d.id}">
        <div class="card-gallery">
          <span class="rank-badge ${index < 3 ? 'top3' : ''}">#${index + 1}</span>
          <span class="comfort-badge ${comfortClass}">${d.comfortBadge}</span>

          <div class="photo-main" onclick="openLightboxForDest('${d.id}', 0)">
            <img src="${d.photos[0].url}" alt="${d.name}" loading="lazy" />
          </div>
          <div class="photo-sub" onclick="openLightboxForDest('${d.id}', 1)">
            <img src="${d.photos[1].url}" alt="${d.photos[1].caption}" loading="lazy" />
          </div>
          <div class="photo-sub" onclick="openLightboxForDest('${d.id}', 2)">
            <img src="${d.photos[2].url}" alt="${d.photos[2].caption}" loading="lazy" />
          </div>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h3>${d.name}</h3>
            <div>
              <span class="price-total">¥${total.toLocaleString()}</span>
              <span class="price-unit">/ 2人全包</span>
            </div>
          </div>

          <p class="card-tagline">${d.tagline}</p>

          <div class="weather-strip">
            ${d.weather.map(w => `
              <div class="w-day">
                <div class="w-date">${w.date.replace('12/', '')}</div>
                <div class="w-cond">${w.icon} ${w.cond}</div>
                <div class="w-temp">${w.temp}</div>
              </div>
            `).join('')}
          </div>

          <div class="transport-summary">
            <div><strong>${t0.name}</strong>（${t0.duration}）</div>
            <div>${t0.baggageNote}</div>
          </div>

          ${d.hsrCompare ? `<div class="compare-note-box"><strong>🚆 高铁 vs 机票：</strong>${d.hsrCompare}</div>` : ''}
          ${d.visaInfo ? `<div class="compare-note-box"><strong>🛂 白本护照政策：</strong>${d.visaInfo}</div>` : ''}

          <div class="card-footer">
            <button class="btn-compare ${inCompare ? 'active' : ''}" onclick="toggleCompare('${d.id}')">
              ${inCompare ? '✓ 已加入对比' : '+ 加入对比'}
            </button>
            <button class="btn-primary" onclick="openModal('${d.id}')">查看真实路线地图 →</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// 3. Controls & Budget Slider Binding
function bindControls() {
  const slider = document.getElementById('budget-slider');
  const sliderVal = document.getElementById('budget-slider-val');
  const visaBanner = document.getElementById('visa-guide-banner');

  document.querySelectorAll('#scope-controls .scope-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#scope-controls .scope-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentScope = btn.dataset.scope;
      if (currentScope === 'domestic') {
        slider.min = 2200;
        slider.max = 5000;
        slider.value = 5000;
        maxBudgetFilter = 5000;
        visaBanner.classList.add('hidden');
      } else {
        slider.min = 2200;
        slider.max = 12000;
        slider.value = 12000;
        maxBudgetFilter = 12000;
        visaBanner.classList.remove('hidden');
      }
      sliderVal.textContent = `¥${maxBudgetFilter.toLocaleString()}`;
      renderHeroMapMarkers();
      renderCards();
    });
  });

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

  slider.addEventListener('input', () => {
    maxBudgetFilter = Number(slider.value);
    sliderVal.textContent = `¥${maxBudgetFilter.toLocaleString()}`;
    renderCards();
  });

  document.getElementById('btn-open-compare').addEventListener('click', openCompareModal);
  document.getElementById('btn-clear-compare').addEventListener('click', () => {
    compareIds = [];
    updateCompareTray();
    renderCards();
  });
}

// 4. Side-by-Side Comparison Interactivity
function toggleCompare(id) {
  if (compareIds.includes(id)) {
    compareIds = compareIds.filter(x => x !== id);
  } else {
    if (compareIds.length >= 3) {
      compareIds.shift();
    }
    compareIds.push(id);
  }
  updateCompareTray();
  renderCards();
}

function updateCompareTray() {
  const tray = document.getElementById('compare-tray');
  const chips = document.getElementById('compare-chips');
  if (compareIds.length === 0) {
    tray.classList.add('hidden');
    return;
  }
  tray.classList.remove('hidden');
  chips.innerHTML = compareIds.map(id => {
    const d = DESTINATIONS.find(x => x.id === id);
    return `<span class="compare-pill">${d.shortName} · ¥${getDefaultTotal(d).toLocaleString()}</span>`;
  }).join('');
}

function openCompareModal() {
  if (compareIds.length < 2) {
    alert('请至少选择 2 个方案进行对比（最多可选 3 个）');
    return;
  }
  const list = compareIds.map(id => DESTINATIONS.find(x => x.id === id));
  const body = document.getElementById('compare-body');
  body.innerHTML = `
    <h2 style="font-size:28px;font-weight:700;letter-spacing:-0.03em;">方案横向对比（2人 · 4天3晚）</h2>
    <table class="compare-table">
      <thead>
        <tr>
          <th>对比维度</th>
          ${list.map(d => `<th style="color:#1d1d1f;font-size:20px;">${d.name}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>2人全包总价</th>
          ${list.map(d => `<td style="font-size:22px;font-weight:700;color:#0071e3;">¥${getDefaultTotal(d).toLocaleString()}</td>`).join('')}
        </tr>
        <tr>
          <th>12/18–21 天气</th>
          ${list.map(d => `<td>${d.weatherSummary}</td>`).join('')}
        </tr>
        <tr>
          <th>主推交通</th>
          ${list.map(d => `<td><strong>${d.transportOptions[0].name}</strong><br/>${d.transportOptions[0].schedule}</td>`).join('')}
        </tr>
        <tr>
          <th>托运行李说明</th>
          ${list.map(d => `<td>${d.transportOptions[0].baggageNote}</td>`).join('')}
        </tr>
        <tr>
          <th>出行舒适度</th>
          ${list.map(d => `<td>${d.comfortBadge}（${d.comfortScore}分）</td>`).join('')}
        </tr>
        <tr>
          <th>核心亮点</th>
          ${list.map(d => `<td>${d.tagline}</td>`).join('')}
        </tr>
        <tr>
          <th>操作</th>
          ${list.map(d => `<td><button class="btn-primary" onclick="closeCompareModal();openModal('${d.id}')">看详细路线地图</button></td>`).join('')}
        </tr>
      </tbody>
    </table>
  `;
  document.getElementById('compare-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCompareModal() {
  document.getElementById('compare-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

// 5. Destination Sheet Modal with Real Interactive Amap Route Map
function openModal(destId) {
  activeModalDest = DESTINATIONS.find(d => d.id === destId);
  if (!activeModalDest) return;
  activeDayIndex = 0;
  activeStopIdx = 0;
  simState = { transportIdx: 0, hotelIdx: 0, diningDelta: 0, addOptionalIdx: {} };

  if (routeMap) {
    routeMap.remove();
    routeMap = null;
  }

  renderModalShell();
  document.getElementById('detail-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Initialize Leaflet map after modal is visible in DOM
  setTimeout(() => {
    initDestinationRouteMap();
    updateRouteMapLayer();
  }, 60);
}

function closeModal() {
  document.getElementById('detail-modal').classList.add('hidden');
  document.body.style.overflow = '';
  if (routeMap) {
    routeMap.remove();
    routeMap = null;
  }
}

function calcGrandTotal() {
  const d = activeModalDest;
  const t = d.transportOptions[simState.transportIdx];
  const h = d.hotelOptions[simState.hotelIdx];
  const optionalExtra = (d.optionalAddons || []).reduce((acc, item, idx) => acc + (simState.addOptionalIdx[idx] ? item.priceForTwo : 0), 0);
  return t.priceForTwo + t.baggageFeeForTwo + t.localTransferForTwo + h.priceForThreeNights + d.baseFoodAndTicketsForTwo + simState.diningDelta + optionalExtra;
}

function renderModalShell() {
  const d = activeModalDest;
  const body = document.getElementById('modal-body');

  body.innerHTML = `
    <div class="modal-hero-photos">
      ${d.photos.map((p, idx) => `
        <div class="modal-hero-photo" onclick="openLightboxForDest('${d.id}', ${idx})">
          <img src="${p.url}" alt="${p.caption}" />
          <div class="modal-hero-caption">${p.caption}</div>
        </div>
      `).join('')}
    </div>

    <div class="modal-content-inner">
      <div class="modal-header-bar">
        <div>
          <h2>${d.name} · 4天3晚路线规划</h2>
          <p class="modal-subtitle">${d.weatherSummary} · ${d.packingTip}</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:14px;color:#6e6e73;">当前试算（2人全包含托运）</div>
          <div id="modal-live-price" class="modal-price-big"></div>
        </div>
      </div>

      <!-- Real Interactive Amap Route Map -->
      <div class="modal-map-section">
        <div class="modal-map-header">
          <span class="section-heading">真实交互路线地图（可缩放 / 点击序号联动行程）</span>
          <div id="modal-day-tabs" class="day-tabs"></div>
        </div>
        <div id="dest-route-map" class="real-route-map"></div>
      </div>

      <!-- Bottom Workspace: Interactive Stops + Interactive Budget Simulator -->
      <div class="modal-grid">
        <div id="modal-stops-panel" class="planner-panel"></div>
        <div id="modal-budget-panel" class="budget-panel"></div>
      </div>
    </div>
  `;

  renderDayTabs();
  renderStopsPanel();
  renderBudgetPanel();
}

function renderDayTabs() {
  const d = activeModalDest;
  const tabs = document.getElementById('modal-day-tabs');
  tabs.innerHTML = `
    ${d.itinerary.map((it, idx) => `
      <button class="day-tab ${idx === activeDayIndex ? 'active' : ''}" onclick="switchDay(${idx})">
        Day ${idx + 1}
      </button>
    `).join('')}
    <button class="day-tab ${activeDayIndex === -1 ? 'active' : ''}" onclick="switchDay(-1)">
      4天全览
    </button>
  `;
}

function renderStopsPanel() {
  const d = activeModalDest;
  const panel = document.getElementById('modal-stops-panel');

  if (activeDayIndex === -1) {
    panel.innerHTML = `
      <div class="day-theme-title"><span>4天行程全览（点击任意一天查看详细接驳）</span></div>
      <div class="route-timeline">
        ${d.itinerary.map((day, dIdx) => `
          <div class="route-stop" onclick="switchDay(${dIdx})">
            <div class="stop-top">
              <span class="stop-badge-num"><span class="stop-circle">D${dIdx + 1}</span> ${day.dateShort}</span>
              <span class="stop-cost">${day.weatherBadge}</span>
            </div>
            <div class="stop-title">${day.theme}</div>
            <div class="stop-desc">${day.stops.map(s => s.title).join(' → ')}</div>
          </div>
        `).join('')}
      </div>
      <div class="xhs-tips-box">
        <h4>12月实测避坑与出片贴士</h4>
        <ul>${d.xhsTips.map(tip => `<li>${tip}</li>`).join('')}</ul>
      </div>
    `;
    return;
  }

  const day = d.itinerary[activeDayIndex];
  panel.innerHTML = `
    <div class="day-theme-title">
      <span>${day.dateShort} · ${day.theme}</span>
      <span style="font-size:14.5px;color:#0071e3;">${day.weatherBadge}</span>
    </div>
    <div class="route-timeline">
      ${day.stops.map((s, idx) => `
        <div class="route-stop ${idx === activeStopIdx ? 'active' : ''}" id="stop-card-${idx}" onclick="focusStop(${idx})">
          <div class="stop-top">
            <span class="stop-badge-num"><span class="stop-circle">${idx + 1}</span> ${s.time}</span>
            <span class="stop-cost">${s.cost}</span>
          </div>
          <div class="stop-title">${s.title}</div>
          <div class="stop-desc">${s.desc}</div>
        </div>
        ${idx < day.stops.length - 1 && s.transitToNext ? `<div class="stop-transit">↓ ${s.transitToNext}</div>` : ''}
      `).join('')}
    </div>
    <div class="xhs-tips-box">
      <h4>12月实测避坑与出片贴士</h4>
      <ul>${d.xhsTips.map(tip => `<li>${tip}</li>`).join('')}</ul>
    </div>
  `;
}

function renderBudgetPanel() {
  const d = activeModalDest;
  const t = d.transportOptions[simState.transportIdx];
  const h = d.hotelOptions[simState.hotelIdx];
  const optionalExtra = (d.optionalAddons || []).reduce((acc, item, idx) => acc + (simState.addOptionalIdx[idx] ? item.priceForTwo : 0), 0);
  const grandTotal = calcGrandTotal();
  const diff = 5000 - grandTotal;

  const livePriceEl = document.getElementById('modal-live-price');
  livePriceEl.textContent = `¥${grandTotal.toLocaleString()}`;
  livePriceEl.style.color = diff >= 0 ? '#1d1d1f' : '#d70015';

  const statusClass = diff >= 400 ? 'bb-ok' : (diff >= 0 ? 'bb-tight' : 'bb-over');
  const statusText = diff >= 0
    ? `符合 5K 预算，结余 ¥${diff.toLocaleString()}`
    : `超出 5K 预算 ¥${Math.abs(diff).toLocaleString()}，可切回更经济选项`;

  const panel = document.getElementById('modal-budget-panel');
  panel.innerHTML = `
    <div class="day-theme-title"><span>2人实时预算试算器</span></div>

    <div class="sim-group">
      <span class="sim-label">1. 往返交通（已含 1 件 20kg 托运行李）</span>
      <div class="sim-options">
        ${d.transportOptions.map((opt, idx) => `
          <button class="sim-opt ${idx === simState.transportIdx ? 'selected' : ''}" onclick="selectTransport(${idx})">
            <div>
              <div style="font-weight:600;">${opt.name}</div>
              <div class="sim-opt-sub">${opt.schedule}</div>
            </div>
            <div class="sim-opt-price">¥${(opt.priceForTwo + opt.baggageFeeForTwo).toLocaleString()}</div>
          </button>
        `).join('')}
      </div>
    </div>

    <div class="sim-group">
      <span class="sim-label">2. 3晚住宿标准（1间房）</span>
      <div class="sim-options">
        ${d.hotelOptions.map((opt, idx) => `
          <button class="sim-opt ${idx === simState.hotelIdx ? 'selected' : ''}" onclick="selectHotel(${idx})">
            <div>
              <div style="font-weight:600;">${opt.name}</div>
              <div class="sim-opt-sub">${opt.area}</div>
            </div>
            <div class="sim-opt-price">¥${opt.priceForThreeNights.toLocaleString()}</div>
          </button>
        `).join('')}
      </div>
    </div>

    <div class="sim-group">
      <span class="sim-label">3. 餐饮消费档位（2人4天）</span>
      <div class="dining-segmented">
        <button class="dining-btn ${simState.diningDelta === -200 ? 'selected' : ''}" onclick="selectDining(-200)">省钱小吃<br/>-¥200</button>
        <button class="dining-btn ${simState.diningDelta === 0 ? 'selected' : ''}" onclick="selectDining(0)">舒适地道<br/>标准</button>
        <button class="dining-btn ${simState.diningDelta === 300 ? 'selected' : ''}" onclick="selectDining(300)">大餐升级<br/>+¥300</button>
      </div>
    </div>

    ${(d.optionalAddons && d.optionalAddons.length) ? `
      <div class="sim-group">
        <span class="sim-label">4. 可选加购体验（2人）</span>
        <div class="sim-options">
          ${d.optionalAddons.map((ad, idx) => `
            <label class="sim-toggle">
              <span>
                <input type="checkbox" ${simState.addOptionalIdx[idx] ? 'checked' : ''} onchange="toggleAddon(${idx})" style="margin-right:8px;transform:scale(1.15);" />
                ${ad.name}
              </span>
              <strong style="color:#0071e3;">+¥${ad.priceForTwo}</strong>
            </label>
          `).join('')}
        </div>
      </div>
    ` : ''}

    <div class="budget-breakdown-list">
      <div class="bb-row"><span>往返大交通（2人）</span><span>¥${t.priceForTwo.toLocaleString()}</span></div>
      <div class="bb-row"><span>20kg 托运行李</span><span>${t.baggageFeeForTwo === 0 ? '¥0（已含）' : '¥' + t.baggageFeeForTwo}</span></div>
      ${t.localTransferForTwo > 0 ? `<div class="bb-row"><span>城际接驳高铁/大巴</span><span>¥${t.localTransferForTwo}</span></div>` : ''}
      <div class="bb-row"><span>3晚住宿（1间）</span><span>¥${h.priceForThreeNights.toLocaleString()}</span></div>
      <div class="bb-row"><span>吃喝 + 门票 + 市内交通</span><span>¥${(d.baseFoodAndTicketsForTwo + simState.diningDelta).toLocaleString()}</span></div>
      ${optionalExtra > 0 ? `<div class="bb-row"><span>加购体验</span><span>¥${optionalExtra}</span></div>` : ''}
      <div class="bb-row"><span>2人总计</span><span>¥${grandTotal.toLocaleString()}</span></div>
    </div>

    <div class="bb-status ${statusClass}">${statusText}</div>
  `;
}

// 6. Initialize & Update Real Leaflet + Amap Route Map
function initDestinationRouteMap() {
  const c = DEST_COORDS[activeModalDest.id].center;
  routeMap = L.map('dest-route-map', {
    center: c,
    zoom: 12
  });
  L.tileLayer(AMAP_TILE_URL, {
    subdomains: ['1', '2', '3', '4'],
    attribution: '高德地图'
  }).addTo(routeMap);
  routeLayerGroup = L.layerGroup().addTo(routeMap);
}

function updateRouteMapLayer() {
  if (!routeMap || !routeLayerGroup) return;
  routeLayerGroup.clearLayers();
  routeMarkers = [];

  const destCoordData = DEST_COORDS[activeModalDest.id];
  const dayColors = ['#0071e3', '#34c759', '#ff9500', '#af52de'];

  if (activeDayIndex === -1) {
    // Plot all 4 days with distinct colors
    const allPts = [];
    activeModalDest.itinerary.forEach((day, dIdx) => {
      const coords = destCoordData.stops[dIdx] || [];
      if (coords.length > 1) {
        L.polyline(coords, { color: dayColors[dIdx], weight: 4, opacity: 0.85 }).addTo(routeLayerGroup);
      }
      coords.forEach((pt, sIdx) => {
        allPts.push(pt);
        const stop = day.stops[sIdx];
        if (!stop) return;
        const pin = L.divIcon({
          className: '',
          html: `<div class="num-pin" style="background:${dayColors[dIdx]}">D${dIdx + 1}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        });
        L.marker(pt, { icon: pin })
          .bindPopup(`<div style="font-size:14.5px;line-height:1.5;"><strong>Day ${dIdx + 1} · ${stop.title}</strong><br/>${stop.time} · ${stop.cost}</div>`)
          .addTo(routeLayerGroup);
      });
    });
    if (allPts.length) routeMap.fitBounds(L.latLngBounds(allPts), { padding: [45, 45], maxZoom: 13 });
    return;
  }

  // Single day route with numbered markers + animated dashed/solid polyline
  const day = activeModalDest.itinerary[activeDayIndex];
  const coords = destCoordData.stops[activeDayIndex] || [];

  if (coords.length > 1) {
    L.polyline(coords, {
      color: '#0071e3',
      weight: 4.5,
      opacity: 0.88
    }).addTo(routeLayerGroup);
  }

  coords.forEach((pt, idx) => {
    const stop = day.stops[idx];
    if (!stop) return;
    const pin = L.divIcon({
      className: '',
      html: `<div class="num-pin">${idx + 1}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
    const marker = L.marker(pt, { icon: pin })
      .bindPopup(`<div style="font-size:15px;line-height:1.5;"><strong>${idx + 1}. ${stop.title}</strong><br/><span style="color:#0071e3;font-weight:600;">${stop.time}</span> · ${stop.cost}<br/><span style="color:#515154;">${stop.desc}</span></div>`)
      .addTo(routeLayerGroup);

    marker.on('click', () => {
      activeStopIdx = idx;
      highlightStopCard(idx);
    });
    routeMarkers.push(marker);
  });

  if (coords.length === 1) {
    routeMap.setView(coords[0], 13);
  } else if (coords.length > 1) {
    routeMap.fitBounds(L.latLngBounds(coords), { padding: [50, 50], maxZoom: 14 });
  }
}

function switchDay(idx) {
  activeDayIndex = idx;
  activeStopIdx = 0;
  renderDayTabs();
  renderStopsPanel();
  updateRouteMapLayer();
}

function focusStop(idx) {
  activeStopIdx = idx;
  highlightStopCard(idx);
  const coords = DEST_COORDS[activeModalDest.id].stops[activeDayIndex] || [];
  if (coords[idx] && routeMap) {
    routeMap.flyTo(coords[idx], 14, { duration: 0.6 });
    if (routeMarkers[idx]) routeMarkers[idx].openPopup();
  }
}

function highlightStopCard(idx) {
  document.querySelectorAll('.route-stop').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`stop-card-${idx}`);
  if (target) {
    target.classList.add('active');
    target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function selectTransport(idx) {
  simState.transportIdx = idx;
  renderBudgetPanel();
}

function selectHotel(idx) {
  simState.hotelIdx = idx;
  renderBudgetPanel();
}

function selectDining(delta) {
  simState.diningDelta = delta;
  renderBudgetPanel();
}

function toggleAddon(idx) {
  simState.addOptionalIdx[idx] = !simState.addOptionalIdx[idx];
  renderBudgetPanel();
}

// 7. Interactive Lightbox with Prev / Next
function openLightboxForDest(destId, photoIdx) {
  const d = DESTINATIONS.find(x => x.id === destId);
  if (!d) return;
  lightboxPhotos = d.photos.map(p => ({ url: p.url, caption: `${d.name} · ${p.caption}` }));
  lightboxIdx = photoIdx;
  showLightboxPhoto();
  document.getElementById('lightbox').classList.remove('hidden');
}

function showLightboxPhoto() {
  const p = lightboxPhotos[lightboxIdx];
  document.getElementById('lightbox-img').src = p.url;
  document.getElementById('lightbox-caption').textContent = `${p.caption}  (${lightboxIdx + 1} / ${lightboxPhotos.length})`;
}

function stepLightbox(dir) {
  if (!lightboxPhotos.length) return;
  lightboxIdx = (lightboxIdx + dir + lightboxPhotos.length) % lightboxPhotos.length;
  showLightboxPhoto();
}

function bindModalEvents() {
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('detail-modal').addEventListener('click', e => {
    if (e.target.id === 'detail-modal') closeModal();
  });

  document.getElementById('compare-close').addEventListener('click', closeCompareModal);
  document.getElementById('compare-modal').addEventListener('click', e => {
    if (e.target.id === 'compare-modal') closeCompareModal();
  });

  document.getElementById('lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox').classList.add('hidden');
  });
  document.getElementById('lightbox-prev').addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1); });
  document.getElementById('lightbox-next').addEventListener('click', e => { e.stopPropagation(); stepLightbox(1); });
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target.id === 'lightbox') document.getElementById('lightbox').classList.add('hidden');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeCompareModal();
      document.getElementById('lightbox').classList.add('hidden');
    } else if (!document.getElementById('lightbox').classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });
}
