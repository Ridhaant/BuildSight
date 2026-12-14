// Pure SVG architectural floor-plate renderer + HTML5 Canvas virtual house & view renderer.

const SVG_NS = "http://www.w3.org/2000/svg";

const KIND_STYLE = {
  bedroom: { fill: "#e0f2fe", stroke: "#0284c7", tag: "BEDROOM" },
  bathroom: { fill: "#ede9fe", stroke: "#7c3aed", tag: "BATHROOM" },
  kitchen: { fill: "#fef3c7", stroke: "#d97706", tag: "KITCHEN" },
  living: { fill: "#dcfce7", stroke: "#15803d", tag: "LIVING / AMENITY" },
};

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text !== null) node.textContent = text;
  return node;
}

export function renderFloorPlanSVG(svg, { property, floor, zoomedUnitId, selectedRoomId, showAccessRoute, onSelectUnit, onSelectRoom }) {
  svg.innerHTML = "";

  // Compute viewBox: whole floor plate vs smooth zoomed-in apartment
  const zoomedUnit = zoomedUnitId ? floor.units.find((u) => u.id === zoomedUnitId) : null;
  if (zoomedUnit) {
    const pad = 28;
    svg.setAttribute("viewBox", `${zoomedUnit.x - pad} ${zoomedUnit.y - pad} ${zoomedUnit.w + pad * 2} ${zoomedUnit.h + pad * 2}`);
  } else {
    svg.setAttribute("viewBox", "0 0 1000 640");
  }

  // Blueprint grid background
  const defs = el("defs");
  const pat = el("pattern", { id: "grid", width: 20, height: 20, patternUnits: "userSpaceOnUse" });
  pat.appendChild(el("path", { d: "M 20 0 L 0 0 0 20", fill: "none", stroke: "#ece7dc", "stroke-width": 1 }));
  defs.appendChild(pat);
  svg.appendChild(defs);
  svg.appendChild(el("rect", { x: 0, y: 0, width: 1000, height: 640, fill: "url(#grid)" }));

  // Outer building slab outline & compass rose
  svg.appendChild(el("rect", { x: 110, y: 95, width: 780, height: 520, rx: 10, fill: "#ffffff", stroke: "#64748b", "stroke-width": 2.5 }));
  svg.appendChild(el("text", { x: 500, y: 55, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: "#334155" }, `N ↑ · ${property.name} · ${floor.label} (Elev. +${floor.elevationFt} ft)`));
  svg.appendChild(el("text", { x: 65, y: 355, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#64748b" }, "← WEST"));
  svg.appendChild(el("text", { x: 938, y: 355, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#64748b" }, "EAST →"));
  svg.appendChild(el("text", { x: 500, y: 632, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#64748b" }, "SOUTH ↓"));

  // Corridors
  for (const c of floor.corridors || []) {
    svg.appendChild(el("rect", { x: c.x, y: c.y, width: c.w, height: c.h, fill: "#f1f5f9", stroke: "#94a3b8", "stroke-dasharray": "6,4" }));
    svg.appendChild(el("text", { x: c.x + c.w / 2, y: c.y + c.h / 2 + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 600, fill: "#475569" }, c.label));
  }

  // Lift & stair cores
  for (const core of floor.cores || []) {
    const isLift = core.kind === "lifts";
    svg.appendChild(el("rect", {
      x: core.x, y: core.y, width: core.w, height: core.h, rx: 4,
      fill: isLift ? "#e0e7ff" : "#fee2e2", stroke: isLift ? "#4338ca" : "#b91c1c", "stroke-width": 1.6
    }));
    svg.appendChild(el("text", { x: core.x + core.w / 2, y: core.y + core.h / 2, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#1e293b" }, core.label));
  }

  // Render units and rooms
  for (const unit of floor.units) {
    const gUnit = el("g", { class: "svg-unit" });
    const isZoomed = zoomedUnit && zoomedUnit.id === unit.id;
    gUnit.appendChild(el("rect", {
      class: "unit-bg",
      x: unit.x, y: unit.y, width: unit.w, height: unit.h, rx: 6,
      fill: "#f8fafc", stroke: unit.accent || "#0f766e", "stroke-width": isZoomed ? 3.5 : 2.2
    }));

    gUnit.appendChild(el("text", {
      x: unit.x + 8, y: unit.y - 6, "font-size": isZoomed ? 11 : 11.5, "font-weight": 700, fill: "#0f172a"
    }, `${unit.name} (${unit.type})`));

    for (const room of unit.rooms) {
      const style = KIND_STYLE[room.kind] || KIND_STYLE.living;
      const rx = unit.x + room.x;
      const ry = unit.y + room.y;
      const isSelected = selectedRoomId === room.id && (!zoomedUnit || zoomedUnit.id === unit.id);

      const gRoom = el("g", { class: "svg-room" });
      gRoom.appendChild(el("rect", {
        class: "room-box",
        x: rx, y: ry, width: room.w, height: room.h, rx: 4,
        fill: style.fill,
        stroke: isSelected ? "#0f172a" : style.stroke,
        "stroke-width": isSelected ? 3 : 1.5
      }));

      // Furnish mini floor-plan details (visible cleanly especially when zoomed in)
      drawMiniRoomSymbols(gRoom, room, rx, ry);

      // Room label + dimensions + window facing (scale cleanly to narrow baths/bedrooms)
      const cx = rx + room.w / 2;
      const cy = ry + room.h / 2;
      const maxChars = room.w < 90 ? 13 : room.w < 140 ? 17 : 23;
      const labelTxt = room.name.length > maxChars ? room.name.slice(0, maxChars - 1) + "…" : room.name;
      const titlePt = room.w < 90 ? 6.8 : room.w < 130 ? 8.0 : 9.4;
      const dimPt = room.w < 90 ? 6.4 : 7.6;
      gRoom.appendChild(el("text", {
        x: cx, y: cy + 2, "text-anchor": "middle", "font-size": titlePt, "font-weight": 700, fill: "#0f172a"
      }, labelTxt));
      gRoom.appendChild(el("text", {
        x: cx, y: cy + 13, "text-anchor": "middle", "font-size": dimPt, "font-weight": 600, fill: "#334155"
      }, `${room.dimsFt} · ${room.windowDir}`));

      gRoom.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!zoomedUnit) onSelectUnit(unit.id, room.id);
        else onSelectRoom(unit.id, room.id);
      });
      gUnit.appendChild(gRoom);
    }

    gUnit.addEventListener("click", () => {
      onSelectUnit(unit.id, unit.rooms[0]?.id);
    });
    svg.appendChild(gUnit);
  }

  // Optional Universal Accessibility route overlay
  if (showAccessRoute && property.accessibility?.routePoints?.length >= 2) {
    const pts = property.accessibility.routePoints.map((p) => p.join(",")).join(" ");
    svg.appendChild(el("polyline", {
      points: pts, fill: "none", stroke: "#16a34a", "stroke-width": 5, "stroke-dasharray": "10,6", "stroke-linecap": "round"
    }));
    svg.appendChild(el("text", { x: 500, y: 295, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#15803d" }, "♿ STEP-FREE WHEELCHAIR PATH (1500mm TURN RADIUS)"));
  }
}

function drawMiniRoomSymbols(g, room, rx, ry) {
  const pad = 6;
  if (room.kind === "bedroom") {
    // Bed outline + pillows
    const bw = Math.min(36, room.w - 16);
    const bh = Math.min(26, room.h - 24);
    if (bw > 16 && bh > 12) {
      g.appendChild(el("rect", { x: rx + pad, y: ry + pad, width: bw, height: bh, rx: 2, fill: "#bae6fd", stroke: "#0369a1", "stroke-width": 1, opacity: 0.75 }));
      g.appendChild(el("rect", { x: rx + pad + 3, y: ry + pad + 3, width: bw / 2 - 4, height: 6, fill: "#ffffff", stroke: "#0284c7", "stroke-width": 0.6 }));
      g.appendChild(el("rect", { x: rx + pad + bw / 2 + 1, y: ry + pad + 3, width: bw / 2 - 4, height: 6, fill: "#ffffff", stroke: "#0284c7", "stroke-width": 0.6 }));
    }
  } else if (room.kind === "kitchen") {
    // Kitchen L-counter + 2 burner rings + sink
    g.appendChild(el("rect", { x: rx + pad, y: ry + pad, width: Math.max(24, room.w - 14), height: 11, fill: "#fde68a", stroke: "#b45309", "stroke-width": 0.9, opacity: 0.8 }));
    g.appendChild(el("circle", { cx: rx + pad + 12, cy: ry + pad + 5.5, r: 2.8, fill: "#451a03" }));
    g.appendChild(el("circle", { cx: rx + pad + 20, cy: ry + pad + 5.5, r: 2.8, fill: "#451a03" }));
  } else if (room.kind === "bathroom") {
    // Sink + shower tray marker
    g.appendChild(el("rect", { x: rx + room.w - 22, y: ry + 5, width: 16, height: 14, fill: "#ddd6fe", stroke: "#6d28d9", "stroke-width": 0.9, opacity: 0.8 }));
    g.appendChild(el("circle", { cx: rx + 12, cy: ry + 11, r: 4, fill: "#ffffff", stroke: "#6d28d9", "stroke-width": 0.9 }));
  } else {
    // Living sofa
    g.appendChild(el("rect", { x: rx + pad, y: ry + room.h - 20, width: Math.min(48, room.w - 16), height: 12, rx: 2, fill: "#bbf7d0", stroke: "#15803d", "stroke-width": 0.9, opacity: 0.8 }));
  }
}

// Interactive HTML5 Canvas Virtual Room + Window-View Renderer
export function renderRoomCanvas(canvas, { floor, unit, room, timeOfDay }) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  // 1. Exterior sky / horizon rendered through window opening
  const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.62);
  if (timeOfDay === "night") {
    skyGrad.addColorStop(0, "#0b132b");
    skyGrad.addColorStop(1, "#1c2541");
  } else if (timeOfDay === "golden") {
    skyGrad.addColorStop(0, "#4c1d95");
    skyGrad.addColorStop(0.55, "#ea580c");
    skyGrad.addColorStop(1, "#fde047");
  } else {
    skyGrad.addColorStop(0, "#38bdf8");
    skyGrad.addColorStop(1, "#e0f2fe");
  }

  // Draw exterior scene inside window zone (center-upper viewport)
  const winX = 95, winY = 44, winW = W - 190, winH = 185;
  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winW, winH);
  ctx.clip();
  ctx.fillStyle = skyGrad;
  ctx.fillRect(winX, winY, winW, winH);

  drawExteriorVista(ctx, winX, winY, winW, winH, floor.elevationFt, room.viewKind, timeOfDay);
  ctx.restore();

  // 2. Architectural interior room envelope (walls, ceiling, wood/stone floor)
  // Top ceiling trapezoid
  ctx.fillStyle = timeOfDay === "night" ? "#334155" : "#f8fafc";
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(winX + winW + 30, winY - 10); ctx.lineTo(winX - 30, winY - 10);
  ctx.closePath(); ctx.fill();

  // Left & Right perspective walls
  ctx.fillStyle = timeOfDay === "night" ? "#475569" : "#ece8df";
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(winX - 30, winY - 10); ctx.lineTo(winX - 30, winY + winH + 22); ctx.lineTo(0, H);
  ctx.closePath(); ctx.fill();

  ctx.beginPath();
  ctx.moveTo(W, 0); ctx.lineTo(winX + winW + 30, winY - 10); ctx.lineTo(winX + winW + 30, winY + winH + 22); ctx.lineTo(W, H);
  ctx.closePath(); ctx.fill();

  // Back wall framing the window
  ctx.fillStyle = timeOfDay === "night" ? "#3b4758" : "#f4f1ea";
  ctx.fillRect(winX - 30, winY - 10, winW + 60, 10);
  ctx.fillRect(winX - 30, winY, 30, winH + 22);
  ctx.fillRect(winX + winW, winY, 30, winH + 22);
  ctx.fillRect(winX - 30, winY + winH, winW + 60, 22);

  // Window mullions
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 4;
  ctx.strokeRect(winX, winY, winW, winH);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(winX + winW / 3, winY); ctx.lineTo(winX + winW / 3, winY + winH);
  ctx.moveTo(winX + (2 * winW) / 3, winY); ctx.lineTo(winX + (2 * winW) / 3, winY + winH);
  ctx.stroke();

  // Floor plane
  const floorY = winY + winH + 22;
  ctx.fillStyle = room.kind === "bathroom" ? "#cbd5e1" : room.kind === "kitchen" ? "#e2dcd0" : "#d6c3a5";
  ctx.beginPath();
  ctx.moveTo(winX - 30, floorY); ctx.lineTo(winX + winW + 30, floorY); ctx.lineTo(W, H); ctx.lineTo(0, H);
  ctx.closePath(); ctx.fill();

  // Floor plank / tile grid lines
  ctx.strokeStyle = "rgba(30,41,59,0.14)";
  ctx.lineWidth = 1;
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    const y = floorY + t * (H - floorY);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // 3. Room-specific interior furniture ("how a normal built house looks")
  drawRoomInteriorFurniture(ctx, room.kind, W, H, floorY);

  // HUD Tag inside top-left of view canvas (clipped cleanly inside box)
  ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
  ctx.fillRect(14, 12, W - 28, 24);
  ctx.save();
  ctx.beginPath();
  ctx.rect(18, 12, W - 36, 24);
  ctx.clip();
  ctx.fillStyle = "#f8fafc";
  ctx.font = "600 10.5px Inter, Segoe UI, sans-serif";
  let hud = `Floor ${floor.shortLabel} (+${floor.elevationFt} ft) · ${room.name} · ${room.windowDir}: ${room.viewTitle}`;
  while (ctx.measureText(hud).width > W - 44 && hud.length > 20) {
    hud = hud.slice(0, -4) + "...";
  }
  ctx.fillText(hud, 22, 28);
  ctx.restore();
}

function drawExteriorVista(ctx, wx, wy, ww, wh, elevFt, viewKind, timeOfDay) {
  const isNight = timeOfDay === "night";
  // Sea / Skyline / Garden altitude curve
  if (viewKind === "sea_skyline" || viewKind === "skyline_partial") {
    const seaY = wy + wh * (elevFt >= 150 ? 0.52 : 0.65);
    ctx.fillStyle = isNight ? "#0f172a" : timeOfDay === "golden" ? "#0369a1" : "#0284c7";
    ctx.fillRect(wx, seaY, ww, wh - (seaY - wy));
    // Distant bridge / horizon towers
    ctx.fillStyle = isNight ? "#1e293b" : "#334155";
    for (let i = 0; i < 8; i++) {
      const bx = wx + 18 + i * 44;
      const bh = elevFt >= 150 ? 22 + (i % 3) * 14 : 52 + (i % 3) * 20;
      ctx.fillRect(bx, seaY + (elevFt >= 150 ? 8 : -bh + 24), 24, bh);
      if (isNight) {
        ctx.fillStyle = "#fde047";
        ctx.fillRect(bx + 5, seaY - 6, 4, 4);
        ctx.fillStyle = "#1e293b";
      }
    }
  } else if (viewKind === "garden" || viewKind === "pool" || viewKind === "courtyard") {
    ctx.fillStyle = isNight ? "#14532d" : "#22c55e";
    ctx.fillRect(wx, wy + wh * 0.62, ww, wh * 0.38);
    if (viewKind === "pool") {
      ctx.fillStyle = isNight ? "#1d4ed8" : "#38bdf8";
      ctx.fillRect(wx + 40, wy + wh * 0.7, ww - 80, 34);
    }
    // Trees
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = isNight ? "#166534" : "#15803d";
      ctx.beginPath();
      ctx.arc(wx + 42 + i * 68, wy + wh * 0.58, 22 + (i % 2) * 8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // City skyline (low / mid / high)
    const groundY = wy + wh * 0.72;
    ctx.fillStyle = isNight ? "#1e293b" : "#94a3b8";
    ctx.fillRect(wx, groundY, ww, wh - (groundY - wy));
    const count = 9;
    for (let i = 0; i < count; i++) {
      const bx = wx + 12 + i * 42;
      const bh = elevFt >= 150 ? 35 + (i % 3) * 16 : 68 + (i % 4) * 18;
      ctx.fillStyle = isNight ? "#0f172a" : "#475569";
      ctx.fillRect(bx, groundY - bh, 30, bh);
      if (isNight) {
        ctx.fillStyle = "#facc15";
        for (let wyy = groundY - bh + 8; wyy < groundY - 8; wyy += 12) {
          ctx.fillRect(bx + 6, wyy, 5, 5);
          ctx.fillRect(bx + 18, wyy, 5, 5);
        }
      }
    }
  }
}

function drawRoomInteriorFurniture(ctx, kind, W, H, floorY) {
  if (kind === "bedroom") {
    // Cozy foreground bed + headboard + bedside lamps
    ctx.fillStyle = "#475569";
    ctx.fillRect(W * 0.28, floorY - 12, W * 0.44, 52);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(W * 0.25, floorY + 26, W * 0.5, H - floorY - 26);
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(W * 0.25, floorY + 52, W * 0.5, H - floorY - 52);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(W * 0.30, floorY + 28, W * 0.17, 16);
    ctx.fillRect(W * 0.53, floorY + 28, W * 0.17, 16);
  } else if (kind === "kitchen") {
    // Modular kitchen granite counter + upper cabinets + cooktop + sink
    ctx.fillStyle = "#92400e";
    ctx.fillRect(W * 0.16, floorY + 12, W * 0.68, H - floorY - 12);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(W * 0.15, floorY + 4, W * 0.70, 12);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(W * 0.22, floorY + 6, 48, 8);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(W * 0.56, floorY + 5, 64, 9);
    ctx.fillStyle = "#d97706";
    ctx.fillRect(W * 0.55, 68, 72, 24); // Chimney hood
  } else if (kind === "bathroom") {
    // Vanity mirror, basin, glass shower partition, grab bar
    ctx.fillStyle = "#64748b";
    ctx.fillRect(W * 0.14, floorY - 75, 110, 68); // mirror
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(W * 0.14, floorY + 4, 118, 48); // vanity cabinet
    ctx.fillStyle = "rgba(125, 211, 252, 0.35)";
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 2;
    ctx.fillRect(W * 0.62, floorY - 110, 125, 140); // glass walk-in shower
    ctx.strokeRect(W * 0.62, floorY - 110, 125, 140);
    // Silver safety grab bar
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(W * 0.67, floorY - 35); ctx.lineTo(W * 0.79, floorY - 35); ctx.stroke();
  } else {
    // Living sofa + coffee table + area rug
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(W * 0.18, floorY + 38, W * 0.64, 54);
    ctx.fillStyle = "#0f766e";
    ctx.fillRect(W * 0.22, floorY + 18, W * 0.56, 48);
    ctx.fillStyle = "#115e59";
    ctx.fillRect(W * 0.22, floorY - 4, W * 0.56, 22);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(W * 0.38, floorY + 72, W * 0.24, 18);
  }
}
