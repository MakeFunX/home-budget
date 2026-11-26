/* HomeBudget charts: hand-drawn canvas donut and bar charts, no libraries.
   Each draw function sizes the canvas to its element and paints from data. */

export function drawDonut(canvas, slices, centerLabel, centerValue) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 300;
  const h = canvas.clientHeight || 300;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const outer = Math.min(w, h) / 2 - 8;
  const inner = outer * 0.62;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, outer, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
  } else {
    let angle = -Math.PI / 2;
    for (const s of slices) {
      const sweep = (s.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outer, angle, angle + sweep);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      angle += sweep;
    }
  }
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.fillStyle = '#1e2a24';
  ctx.textAlign = 'center';
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText(centerValue, cx, cy - 2);
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(centerLabel, cx, cy + 20);
}

export function drawBars(canvas, rows) {
  /* rows: [{label, value, budget, color}] — one horizontal bar per row,
     with a tick showing where the budget sits. */
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 560;
  const rowH = 44;
  const h = rows.length * rowH + 8;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const labelW = 118;
  const barX = labelW;
  const barW = w - barX - 90;
  const max = Math.max(1, ...rows.map((r) => Math.max(r.value, r.budget)));
  ctx.font = '13px system-ui, sans-serif';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    ctx.fillStyle = '#1e2a24';
    ctx.textAlign = 'left';
    ctx.fillText(r.label, 0, y + 15);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(barX, y, barW, 16);
    const fillW = Math.max(2, (r.value / max) * barW);
    ctx.fillStyle = r.value > r.budget ? '#dc2626' : r.color;
    ctx.fillRect(barX, y, fillW, 16);
    const tickX = barX + (r.budget / max) * barW;
    ctx.fillStyle = '#1e2a24';
    ctx.fillRect(tickX - 1, y - 3, 2, 22);
    ctx.fillStyle = '#475569';
    ctx.textAlign = 'right';
    ctx.fillText(`$${Math.round(r.value)}`, w, y + 15);
  });
}

export function drawMonthBars(canvas, days) {
  /* days: [{label, value}] — vertical bars of daily spending across the month. */
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 560;
  const h = 180;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(1, ...days.map((d) => d.value));
  const pad = 8;
  const slot = (w - pad * 2) / days.length;
  const barW = Math.max(2, slot - 3);
  days.forEach((d, i) => {
    const bh = (d.value / max) * (h - 34);
    const x = pad + i * slot;
    ctx.fillStyle = d.value > 0 ? '#0f766e' : '#e2e8f0';
    ctx.fillRect(x, h - 24 - bh, barW, bh);
  });
  ctx.fillStyle = '#64748b';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Nov 1', pad, h - 8);
  ctx.textAlign = 'right';
  ctx.fillText('Nov 30', w - pad, h - 8);
}
