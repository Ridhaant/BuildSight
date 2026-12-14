import { PROPERTIES } from "./data/properties.js";
import { renderFloorPlanSVG, renderRoomCanvas } from "./renderer.js";

const state = {
  propertyId: PROPERTIES[0].id,
  floorId: PROPERTIES[0].floors[2].id, // Default Floor 6 residential view
  zoomedUnitId: null,
  selectedUnitId: PROPERTIES[0].floors[2].units[0].id,
  selectedRoomId: PROPERTIES[0].floors[2].units[0].rooms[0].id,
  showAccessRoute: false,
  timeOfDay: "day",
  activeTab: "tab-features",
};

const els = {
  propSelect: document.getElementById("property-select"),
  propSubtitle: document.getElementById("prop-subtitle"),
  floorStack: document.getElementById("floor-stack"),
  svg: document.getElementById("floorplan-svg"),
  canvas: document.getElementById("room-canvas"),
  planHeading: document.getElementById("plan-heading"),
  planSub: document.getElementById("plan-sub"),
  floorSummaryText: document.getElementById("floor-summary-text"),
  floorHighlights: document.getElementById("floor-highlights"),
  roomQuickPills: document.getElementById("room-quick-pills"),
  roomTitle: document.getElementById("room-title"),
  roomDims: document.getElementById("room-dims"),
  roomDesc: document.getElementById("room-desc"),
  roomViewBadge: document.getElementById("room-view-badge"),
  roomFixtures: document.getElementById("room-fixtures"),
  btnWholeFloor: document.getElementById("btn-whole-floor"),
  btnZoomUnit: document.getElementById("btn-zoom-unit"),
  btnPrevFloor: document.getElementById("btn-prev-floor"),
  btnNextFloor: document.getElementById("btn-next-floor"),
  btnAccessToggle: document.getElementById("btn-access-toggle"),
  tabFeatures: document.getElementById("tab-features"),
  tabAccess: document.getElementById("tab-access"),
  tabAll: document.getElementById("tab-all"),
  tabWan22: document.getElementById("tab-wan22"),
};

function getContext() {
  const prop = PROPERTIES.find((p) => p.id === state.propertyId) || PROPERTIES[0];
  const floorIdx = Math.max(0, prop.floors.findIndex((f) => f.id === state.floorId));
  const floor = prop.floors[floorIdx] || prop.floors[0];
  const unit = floor.units.find((u) => u.id === state.selectedUnitId) || floor.units[0];
  const room = unit.rooms.find((r) => r.id === state.selectedRoomId) || unit.rooms[0];
  return { prop, floorIdx, floor, unit, room };
}

function selectFloor(floorId) {
  const prop = PROPERTIES.find((p) => p.id === state.propertyId);
  const floor = prop.floors.find((f) => f.id === floorId) || prop.floors[0];
  state.floorId = floor.id;
  state.zoomedUnitId = null;
  state.selectedUnitId = floor.units[0].id;
  state.selectedRoomId = floor.units[0].rooms[0].id;
  render();
}

function renderPropertyOptions() {
  els.propSelect.innerHTML = "";
  for (const p of PROPERTIES) {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `${p.name} · ${p.city}`;
    if (p.id === state.propertyId) opt.selected = true;
    els.propSelect.appendChild(opt);
  }
}

function renderFloorStack(prop, activeFloor) {
  els.floorStack.innerHTML = "";
  for (const fl of prop.floors) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `floor-btn ${fl.id === activeFloor.id ? "active" : ""}`;
    btn.innerHTML = `
      <div class="f-top"><span>${fl.label}</span><span>+${fl.elevationFt} ft</span></div>
      <div class="f-sub">${fl.units.length} zone(s) · Ceiling ${fl.ceilingFt} ft</div>
    `;
    btn.addEventListener("click", () => selectFloor(fl.id));
    els.floorStack.appendChild(btn);
  }
}

function renderRoomDetails(floor, unit, room) {
  els.roomQuickPills.innerHTML = "";
  for (const r of unit.rooms) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `btn-light ${r.id === room.id ? "active" : ""}`;
    b.textContent = r.name;
    b.addEventListener("click", () => {
      state.selectedRoomId = r.id;
      render();
    });
    els.roomQuickPills.appendChild(b);
  }

  els.roomTitle.textContent = `${unit.name} · ${room.name}`;
  els.roomDims.textContent = `${room.dimsFt} · Ceiling ${floor.ceilingFt} ft`;
  els.roomDesc.textContent = room.desc;
  els.roomViewBadge.textContent = `Window Sightline (${room.windowDir}): ${room.viewTitle} at +${floor.elevationFt} ft elevation`;

  els.roomFixtures.innerHTML = "";
  for (const fx of room.fixtures || []) {
    const sp = document.createElement("span");
    sp.className = "pill";
    sp.textContent = fx;
    els.roomFixtures.appendChild(sp);
  }
}

function renderTabs(prop, floor, unit, room) {
  // 1. Building Features
  els.tabFeatures.innerHTML = prop.buildingFeatures
    .map(
      (grp) => `
    <div class="spec-card">
      <h4>${grp.category}</h4>
      <ul>${grp.items.map((it) => `<li>${it}</li>`).join("")}</ul>
    </div>`
    )
    .join("");

  // 2. Accessibility Matrix
  els.tabAccess.innerHTML = `
    <p style="font-size:0.84rem;margin:0 0 10px;"><strong>${prop.accessibility.summary}</strong></p>
    <div class="card-grid">
      ${prop.accessibility.metrics
        .map(
          (m) => `
        <div class="spec-card">
          <h4>${m.label}</h4>
          <div style="font-size:0.82rem;">${m.value}</div>
        </div>`
        )
        .join("")}
    </div>`;

  // 3. All Property Specs & Room Inventory Table
  const unitRows = prop.floors
    .flatMap((fl) =>
      fl.units.map((u) => {
        const roomsSummary = u.rooms.map((r) => `${r.name} (${r.dimsFt}, ${r.windowDir} view)`).join(" · ");
        return `<div class="spec-card"><h4>${fl.label} · ${u.name}</h4><p style="font-size:0.78rem;margin:0 0 4px;"><strong>${u.type}</strong> · Facing ${u.facing}</p><div style="font-size:0.76rem;color:var(--muted);">${roomsSummary}</div></div>`;
      })
    )
    .join("");
  els.tabAll.innerHTML = `
    <p style="font-size:0.82rem;margin:0 0 10px;"><strong>${prop.name}</strong> · ${prop.city} · ${prop.badge} · <em>${prop.reraNote}</em></p>
    <div class="card-grid">${unitRows}</div>`;

  // 4. Wan 2.2 Cloud Pipeline Generator Preview
  const prompt = `Photorealistic interior architectural walkthrough of ${unit.name} on ${floor.label} (+${floor.elevationFt} ft) in ${prop.city}, inside the ${room.name} (${room.dimsFt}), showing ${room.fixtures.join(", ")}. Steady camera panning gently toward the ${room.windowDir} window revealing ${room.viewTitle}. Natural ${state.timeOfDay} sunlight, crisp textures.`;
  const cli5b = `python generate.py --task ti2v-5B --size 1280*704 --ckpt_dir ./Wan2.2-TI2V-5B --offload_model True --convert_model_dtype --t5_cpu --image ./site_photos/${prop.id}/${floor.id}_${unit.id}_${room.id}.jpg --prompt "${prompt}"`;
  const cli14b = `python generate.py --task i2v-A14B --size 1280*720 --ckpt_dir ./Wan2.2-I2V-A14B --offload_model True --convert_model_dtype --image ./site_photos/${prop.id}/${floor.id}_${unit.id}_${room.id}.jpg --prompt "${prompt}"`;

  els.tabWan22.innerHTML = `
    <p style="font-size:0.82rem;margin:0 0 8px;">
      Use these commands with the attached <code>Wan2.2-main/generate.py</code> repository on a cloud GPU with downloaded HuggingFace weights (<code>&gt;= 24 GB</code> VRAM for <code>ti2v-5B</code> or <code>&gt;= 80 GB</code> VRAM for <code>i2v-A14B</code>). Always seed <code>--image</code> from a real site photograph so layout geometry stays faithful. Export all rooms via <code>python wan22_tour_exporter.py</code>.
    </p>
    <div class="code-box"># Active Room Cloud Tour Command (Wan2.2 TI2V-5B, >=24 GB VRAM):
${cli5b}

# High-Capacity Cloud Command (Wan2.2 I2V-A14B, >=80 GB VRAM):
${cli14b}</div>`;
}

function render() {
  const { prop, floorIdx, floor, unit, room } = getContext();

  els.propSubtitle.textContent = `${prop.name} · ${prop.city} · ${prop.badge}`;
  els.planHeading.textContent = state.zoomedUnitId
    ? `Zoomed Unit: ${unit.name} (${floor.shortLabel})`
    : `Full Floor Plan: ${floor.label}`;
  els.planSub.textContent = state.zoomedUnitId
    ? "Click any color-coded room (Bedroom, Bathroom, Kitchen, Living) to update interior & view."
    : "Showing full building floor plate. Click any unit or click 'Zoom Into Selected Unit' to inspect inside.";

  els.btnWholeFloor.classList.toggle("active", !state.zoomedUnitId);
  els.btnZoomUnit.classList.toggle("active", Boolean(state.zoomedUnitId));
  els.btnPrevFloor.disabled = floorIdx <= 0;
  els.btnNextFloor.disabled = floorIdx >= prop.floors.length - 1;
  els.btnAccessToggle.textContent = state.showAccessRoute ? "♿ Accessibility Path: ON" : "♿ Accessibility Path: OFF";

  renderFloorStack(prop, floor);
  renderFloorPlanSVG(els.svg, {
    property: prop,
    floor,
    zoomedUnitId: state.zoomedUnitId,
    selectedRoomId: room.id,
    showAccessRoute: state.showAccessRoute,
    onSelectUnit: (uid, rid) => {
      state.selectedUnitId = uid;
      state.zoomedUnitId = uid;
      if (rid) state.selectedRoomId = rid;
      render();
    },
    onSelectRoom: (uid, rid) => {
      state.selectedUnitId = uid;
      state.selectedRoomId = rid;
      render();
    },
  });

  els.floorSummaryText.textContent = floor.summary;
  els.floorHighlights.innerHTML = "";
  for (const h of floor.highlights || []) {
    const sp = document.createElement("span");
    sp.className = "pill";
    sp.textContent = h;
    els.floorHighlights.appendChild(sp);
  }

  renderRoomCanvas(els.canvas, { floor, unit, room, timeOfDay: state.timeOfDay });
  renderRoomDetails(floor, unit, room);
  renderTabs(prop, floor, unit, room);
}

// Event Listeners
els.propSelect.addEventListener("change", (e) => {
  state.propertyId = e.target.value;
  const p = PROPERTIES.find((x) => x.id === state.propertyId);
  const fl = p.floors[Math.min(2, p.floors.length - 1)];
  selectFloor(fl.id);
});

els.btnWholeFloor.addEventListener("click", () => {
  state.zoomedUnitId = null;
  render();
});

els.btnZoomUnit.addEventListener("click", () => {
  const { unit } = getContext();
  state.zoomedUnitId = unit.id;
  render();
});

els.btnPrevFloor.addEventListener("click", () => {
  const { prop, floorIdx } = getContext();
  if (floorIdx > 0) selectFloor(prop.floors[floorIdx - 1].id);
});

els.btnNextFloor.addEventListener("click", () => {
  const { prop, floorIdx } = getContext();
  if (floorIdx < prop.floors.length - 1) selectFloor(prop.floors[floorIdx + 1].id);
});

els.btnAccessToggle.addEventListener("click", () => {
  state.showAccessRoute = !state.showAccessRoute;
  render();
});

document.getElementById("tod-controls").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-tod]");
  if (!btn) return;
  state.timeOfDay = btn.dataset.tod;
  for (const b of document.querySelectorAll("#tod-controls button")) b.classList.toggle("active", b === btn);
  render();
});

document.getElementById("detail-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-tab]");
  if (!btn) return;
  state.activeTab = btn.dataset.tab;
  for (const b of document.querySelectorAll("#detail-tabs button")) b.classList.toggle("active", b === btn);
  for (const p of document.querySelectorAll(".tab-panel")) p.classList.toggle("active", p.id === state.activeTab);
});

renderPropertyOptions();
render();
