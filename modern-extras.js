/* "Proposal at a Glance" executive-summary page for the Modern design.
   Built only from data already in the form. Designed and developed by Kalpana Zala */
(function(){
const e = s => String(s ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const num = v => { const n = parseFloat(String(v ?? "").replace(/,/g,"")); return isNaN(n) ? null : n; };
const fmt = n => Number.isInteger(n) ? n.toLocaleString("en-AU") : n.toLocaleString("en-AU",{minimumFractionDigits:2,maximumFractionDigits:2});

window.buildGlanceHTML = function(data){
  const c = data.client || {}, scope = data.scope || [], fees = data.fees || [];
  const legal = String(c.legal_name || "the client").trim().replace(/\.$/, "");
  const short = String(c.short_name || legal).trim();
  // service areas (one per section number, in order)
  const areas = []; const seen = new Set(); let tasks = 0;
  for (const r of scope){
    const sec = String(r.sec ?? "").trim(); if (!sec) continue;
    if (!seen.has(sec)){ seen.add(sec); areas.push(String(r.title || "").replace(/[:\s]+$/,"").replace(/,?\s*including$/i,"").trim()); }
    if (String(r.text || "").trim()) tasks++; else if (!String(r.item||"").trim()) tasks++;
  }
  // fee headline: first fee row
  let feeVal = "", feeLab = "Fee";
  const f0 = fees.find(r => r.particulars || r.rate || r.hours);
  if (f0){
    const h = num(f0.hours), rate = num(f0.rate);
    let w = num(f0.week); if (w === null && h !== null && rate !== null) w = h * rate;
    let f = num(f0.fortnight); if (f === null && w !== null) f = w * 2;
    if (f !== null){ feeVal = fmt(f) + "$"; feeLab = "Per fortnight" + (f0.table ? " · " + f0.table.replace(/^for the\s+/i, "") : ""); }
  }
  // commencement: first **bold** phrase in the commencement text
  const m = /\*\*(.+?)\*\*/.exec(String(c.commencement || ""));
  const start = m ? m[1] : "To be agreed";
  const stat = (v, l) => `<div class="g-stat"><div class="g-v">${e(v)}</div><div class="g-l">${e(l)}</div></div>`;
  return `
<div class="section glance" id="sec-00">
  <div class="kicker">Executive Summary</div>
  <h2>Proposal at a Glance</h2>
  <p class="g-intro">PNRC Pty Ltd proposes to provide <strong>${e(legal)}</strong> with a managed finance operations service for <strong>${e(c.services_title || "finance operations")}</strong>${c.systems ? `, delivered across <strong>${e(c.systems)}</strong>` : ""}. This page summarises the engagement; full details follow in the sections of this proposal.</p>
  <div class="g-stats">
    ${stat(areas.length || "–", "Service areas")}
    ${stat(tasks || "–", "Defined tasks")}
    ${stat(start, "Proposed start")}
    ${feeVal ? stat(feeVal, feeLab) : ""}
  </div>
  <div class="g-cols">
    <div class="g-box">
      <div class="g-h">What's included</div>
      <ol class="g-areas">${areas.map(a => `<li>${e(a)}</li>`).join("")}</ol>
    </div>
    <div class="g-box">
      <div class="g-h">Why PNRC</div>
      <div class="g-why"><b>ISO/IEC 27001 &amp; 27701 certified</b><span>Information security and privacy management certified – see Section 07.</span></div>
      <div class="g-why"><b>Dedicated team, senior oversight</b><span>Dedicated resources with senior review and continuous improvement – see Sections 03 and 04.</span></div>
      <div class="g-why"><b>Local presence</b><span>Offices in Queensland, New South Wales and the ACT – see Section 09.</span></div>
    </div>
  </div>
  <div class="g-next">
    <div class="g-h">Next steps</div>
    <div class="g-steps"><div><span>1</span>Review this proposal with your team</div><div><span>2</span>Confirm the commencement date</div><div><span>3</span>Sign the acceptance in Section 08</div></div>
  </div>
  <div class="g-for">Prepared for ${e(short)}${c.ref_no ? ` · Ref ${e(c.ref_no)}` : ""}</div>
</div>`;
};
})();
