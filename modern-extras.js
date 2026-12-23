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

/* "Detailed" template: Why PNRC + Scope Boundaries pages, built only from facts already stated in the proposal */
(function(){
const e = s => String(s ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const li = a => a.map(x => `<li>${x}</li>`).join("");

window.buildWhyHTML = function(){
  return `
<div class="section why" id="sec-03a">
  <div class="kicker">Credentials</div>
  <h2>Why PNRC</h2>
  <p class="g-intro">A managed finance partner built around security, accountability and continuity – the safeguards below apply from day one of the engagement.</p>
  <div class="w-grid">
    <div class="w-card"><div class="w-ic">ISO</div><div class="w-t">Certified information security &amp; privacy</div>
      <div class="w-d">ISO/IEC 27001:2022 (information security management) and ISO/IEC 27701:2019 (privacy information management). Certificates in Section 07.</div></div>
    <div class="w-card"><div class="w-ic">$</div><div class="w-t">Insurance cover</div>
      <ul class="w-list"><li><b>$20 million</b> Public Liability</li><li><b>$5 million</b> Professional Indemnity</li><li><b>$2 million</b> Cyber Insurance</li></ul></div>
    <div class="w-card"><div class="w-ic">AU</div><div class="w-t">Australian offices</div>
      <ul class="w-list"><li>12 Kerry Road, Acacia Ridge QLD 4110</li><li>1 Maitland Place, Norwest NSW 2153</li><li>Suite 19, Level 2, 7 Neptune St, Woden ACT 2606</li></ul></div>
    <div class="w-card"><div class="w-ic">✓</div><div class="w-t">Senior oversight</div>
      <div class="w-d">Dedicated operational resources supported by senior review, structured workflows and ongoing process improvement.</div></div>
  </div>
  <div class="g-box w-values">
    <div class="g-h">Our service is built on</div>
    <div class="w-chips">${["Professionalism","Integrity","Confidentiality","Accountability","Quality assurance","Information security","Risk awareness","Continuous improvement"].map(x=>`<span>${x}</span>`).join("")}</div>
  </div>
  <div class="g-next w-ongoing">
    <div class="g-h">How we keep improving</div>
    <div class="w-d">The service is periodically reviewed across performance, workload and transaction volumes, participant growth, resource requirements, process efficiency, service priorities, financial and operational requirements, and opportunities for automation or systems improvement.</div>
  </div>
</div>`;
};

window.buildBoundariesHTML = function(data){
  const c = data.client || {}, scope = data.scope || [];
  const who = e(String(c.short_name || c.legal_name || "the client").trim());
  const areas = []; const seen = new Set();
  for (const r of scope){ const s = String(r.sec ?? "").trim(); if (s && !seen.has(s)){ seen.add(s); areas.push(e(String(r.title||"").replace(/[:\s]+$/,"").replace(/,?\s*including$/i,"").trim())); } }
  return `
<div class="section wide bnd" id="sec-04a">
  <div class="kicker">Scope Boundaries</div>
  <h2>What's Included, What's Not</h2>
  <p class="g-intro">A clear view of the engagement boundaries, so expectations are agreed upfront. Full detail is in Section 04 (Scope of Work), Section 05 (Commercial Terms) and Section 06 (Terms &amp; Conditions).</p>
  <div class="b-cols">
    <div class="b-col in"><div class="b-h">Included</div><ul>${li(areas)}</ul></div>
    <div class="b-col out"><div class="b-h">Not included unless agreed in writing</div><ul>${li(["External audit or assurance services","Guarantees of financial statement accuracy","Guarantees of NDIS claiming outcomes or regulatory decisions","Specialist legal advice","Specialist tax advice","Independent valuation or forensic services","Specialist clinical advice","Services requiring a regulated professional outside the agreed scope","Remediation, reconstruction or historical reconciliation work outside the agreed scope (assessed and charged separately)"])}</ul></div>
  </div>
  <div class="b-cols">
    <div class="b-col need"><div class="b-h">What we need from ${who}</div><ul>${li(["Relevant systems and platforms","Accurate and complete financial and participant information","Required documentation and supporting records","Appropriate approvals and authorisations","Relevant personnel and management contacts","Timely responses to queries and exceptions"])}</ul></div>
    <div class="b-col asm"><div class="b-h">Pricing assumptions</div><ul>${li(["Fees are based on the scope, transaction volumes, participant numbers and resource requirements identified at commencement","Fees may be reviewed if volumes, participant numbers, complexity or workload increase by <b>10% or more</b> – agreed with management first","Information, documentation and system access provided are accurate, complete and reasonably available","Requests outside the agreed scope are assessed separately"])}</ul></div>
  </div>
</div>`;
};
})();
