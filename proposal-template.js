/* PNRC proposal template – fixed text & layout. Designed and developed by Kalpana Zala */
(function(){
const e = s => String(s ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const rich = s => e(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const TOC = [["01","Covering Letter"],["02","Approach & Methodology"],["03","Our Team"],["04","Scope of Work"],["05","Fees & Invoice Terms"],["06","Terms & Conditions"],["07","ISO Certification"],["08","Conclusion & Acceptance"],["09","Contact Us"]];
const CERTS = ["assets/cert1.svg","assets/cert2.svg"];
const num = v => { const n = parseFloat(String(v ?? "").replace(/,/g,"")); return isNaN(n) ? null : n; };
const usd = v => { const m = money(v); return m ? m + "$" : ""; };
const money = v => { if (v === null || v === undefined || v === "") return ""; const n = num(v); if (n === null) return e(v); return Number.isInteger(n) ? n.toLocaleString("en-AU") : n.toLocaleString("en-AU",{minimumFractionDigits:2,maximumFractionDigits:2}); };

function buildScope(rows){
  const out=[]; let cs=null, cb=null;
  for (const r of rows){
    const sec=String(r.sec??"").trim(), sub=String(r.sub??"").trim();
    if (!sec && !r.text) continue;
    if (sec!==cs){ if(cs!==null) out.push({k:"gap"}); out.push({k:"sec",no:sec,text:r.title,freq:""}); cs=sec; cb=sub; if(sub) out.push({k:"sub",text:sub}); }
    // a section with no items (e.g. "Submit Long Service Leave Returns") carries its own frequency
    if (!String(r.text??"").trim() && !String(r.item??"").trim()){ for(let k=out.length-1;k>=0;k--){ if(out[k].k==="sec"){ out[k].freq=String(r.freq??"").trim(); break; } } continue; }
    else if (sub!==cb){ out.push({k:"gap"}); if(sub) out.push({k:"sub",text:sub}); cb=sub; }
    const fq=String(r.freq??"").trim();
    const prev=out[out.length-1];
    // blank frequency = merge with the row above (same block)
    if(!fq && prev && prev.k==="item"){ let o=prev; while(o.span===0) o=o.owner; o.span++; out.push({k:"item",item:r.item,text:r.text,span:0,owner:o}); }
    else out.push({k:"item",item:r.item,text:r.text,freq:fq,span:1});
  }
  return out;
}
function scopeHTML(rows){
  return rows.map(r=>{
    if(r.k==="gap") return '</tbody></table><table class="scope grpt"><colgroup><col class="c1"><col class="c2"><col class="c3"><col class="c4"></colgroup><tbody><tr class="gap"><td></td><td></td><td></td><td></td></tr>';
    if(r.k==="sec") return `<tr class="sec"><td class="sr">${e(r.no)}</td><td class="it"></td><td class="pa">${e(r.text)}</td><td class="fq">${e(r.freq||"")}</td></tr>`;
    if(r.k==="sub") return `<tr class="sub"><td class="sr"></td><td class="it"></td><td class="pa">${e(r.text)}</td><td class="fq"></td></tr>`;
    return `<tr><td class="sr"></td><td class="it">${e(r.item)}</td><td class="pa">${e(r.text)}</td>${r.span>0?`<td class="fq" rowspan="${r.span}">${e(r.freq)}</td>`:""}</tr>`;
  }).join("");
}
function buildFees(rows){
  const m=new Map();
  for(const r of rows){
    if(!r.particulars && !r.hours && !r.rate) continue;
    const t=(r.table||"Fees").trim(), h=num(r.hours), rate=num(r.rate);
    let w=num(r.week); if(w===null && h!==null && rate!==null) w=h*rate;
    let f=num(r.fortnight); if(f===null && w!==null) f=w*2;
    if(!m.has(t)) m.set(t,[]);
    m.get(t).push({...r,w,f});
  }
  return [...m].map(([title,rs])=>({title,rows:rs,total:rs.length>1,tw:rs.reduce((a,x)=>a+(x.w||0),0),tf:rs.reduce((a,x)=>a+(x.f||0),0)}));
}
function feeHTML(tables){
  return tables.map(t=>`<table class="fees"><caption>${e(t.title)}</caption>
    <colgroup><col class="f1"><col class="f2"><col class="f3"><col class="f4"><col class="f5"><col class="f6"></colgroup>
    <tr><th>Sr.</th><th class="l">Particulars</th><th>No. of Hours</th><th>Rate ($)</th><th>Amount / Week ($)</th><th>Amount / Fortnight ($)</th></tr>
    ${t.rows.map(r=>`<tr><td>${e(r.sr)}</td><td class="l">${e(r.particulars)}</td><td>${money(r.hours)}${r.hours_note?`<br><span class="hn">${e(r.hours_note)}</span>`:""}</td><td>${usd(r.rate)}</td><td>${usd(r.w)}</td><td>${usd(r.f)}</td></tr>`).join("")}
    ${t.total?`<tr class="total"><td></td><td class="l">Total</td><td></td><td></td><td>${usd(t.tw)}</td><td>${usd(t.tf)}</td></tr>`:""}
  </table>`).join("");
}
function timelineHTML(cl, rows){
  rows=(rows||[]).filter(r=>String(r.period||"").trim()||String(r.focus||"").trim()||String(r.outcome||"").trim());
  if(!rows.length) return "";
  const title=String(cl.timeline_title||"Delivery Timeline").trim(), intro=String(cl.timeline_intro||"").trim();
  return `<div class="tlw">
  <div class="ct-title">${e(title.toUpperCase())}</div>
  ${intro?`<p class="tl-intro">${rich(intro)}</p>`:""}
  <table class="tl"><colgroup><col class="t1"><col class="t2"><col class="t3"></colgroup>
    <tr><th>Period</th><th>Principal Focus</th><th>Intended Outcome</th></tr>
    ${rows.map(r=>`<tr><td class="c">${e(r.period)}</td><td>${e(r.focus)}</td><td>${e(r.outcome)}</td></tr>`).join("")}
  </table></div>`;
}
function certHTML(){
  return CERTS.map((src,i)=>{
    const first=i===0, last=i===CERTS.length-1;
    return `<div class="${first?"section":"cert-page"}" ${first?'id="sec-07"':""}>
  <div class="kicker">Section 07${first?"":" (Continued)"}</div>
  <h2>ISO Certification</h2>
  ${first?'<p class="intro"><span class="l1">PNRC Pty Ltd maintains internationally recognised quality and information-security management certifications.</span><br>Copies of our current certificates are provided below for your reference.</p>':""}
  <img class="cert-slot ${first?"cert-first":"cert-next"}" src="${src}">
  ${last?'<span id="end-07"></span>':""}
</div>`;}).join("");
}
function longDate(v){
  if(!v) return "";
  const d=new Date(v+"T00:00:00"); if(isNaN(d)) return v;
  return `${d.getDate()} ${d.toLocaleString("en-AU",{month:"long"})} ${d.getFullYear()}`;
}
function prepClient(x){
  // one registered name drives letter, cover, header, team page and acceptance
  const legal=(x.legal_name||"").trim();
  const short=(x.short_name||"").trim()||legal;
  return {
    legal_name: legal,
    legal_end: /\.$/.test(legal) ? legal : legal+".",
    short_name: short,
    short_poss: /s$/i.test(short) ? short+"\u2019" : short+"\u2019s",
    cover_name: legal.toUpperCase(),
    header_name: legal.toUpperCase(),
    contact_names: x.contact_names||"", contact_title: x.contact_title||"",
    address_lines: String(x.address||"").split(/\n|\|/).map(s=>s.trim()).filter(Boolean),
    ref_no: x.ref_no||"", date_long: longDate(x.date),
    services_title: x.services_title||"NDIS Claiming, Payroll and Other Services",
    // cover title: one cover line per line of the field; older one-line titles keep the old "Proposal for Outsourcing" first line
    ...(()=>{ let L=String(x.services_title||"NDIS Claiming, Payroll and Other Services").split(/\n/).map(t=>t.trim()).filter(Boolean);
      if(!/^proposal\b/i.test(L[0]||"")) L=["Proposal for Outsourcing"].concat(L);
      return { cover_title_html: L.map(t=>e(t)).join(" <br>"), header_title: L.join(" ") }; })(),
    subject: x.subject||"", systems: x.systems||"",
    commencement_html: rich(x.commencement),
    resourcing_note: x.resourcing_note||""
  };
}
window.buildProposalBody = function(data){
  const c=prepClient(data.client||{});
  const scopeRows=buildScope(data.scope||[]);
  const feeTables=buildFees(data.fees||[]);
  return `

<!-- running header (every inner page) -->


<!-- ============ COVER ============ -->
<div class="cover">
  <div class="band"></div>
  <img class="logo" src="assets/logo.png">
  <div class="eyebrow">Finance Operations Outsourcing</div>
  <h1>${c.cover_title_html}</h1>
  <div class="vline"></div>
  <div class="lab l1">Presented by</div><div class="val v1">PNRC Pty Ltd</div>
  <div class="lab l2">Prepared for</div><div class="val v2">${e(c.cover_name)}</div>
  <div class="foot">Ref: ${e(c.ref_no)}<span class="gap"></span>Date: ${e(c.date_long)}<br><span class="pc">Private &amp; Confidential</span></div>
</div>

<!-- ============ CONTENTS ============ -->
<div class="section">
  <div class="hdr"><table><tr>
  <td><span class="brand">PNRC</span>&nbsp;&nbsp;|&nbsp;&nbsp;${e(c.header_title)}</td>
  <td class="right">${e(c.header_name)}</td>
</tr></table></div>
  <div class="kicker">What's Inside</div>
  <div class="toc-title">Contents</div>
  <table class="toc"><colgroup><col class="cn"><col><col class="cp"></colgroup>
${TOC.map(([n,tt])=>`<tr><td class="n">${n}</td><td class="t">${e(tt)}<span class="dots"> ${".".repeat(160)}</span></td><td class="p"><span id="toc-${n}">00</span></td></tr>`).join("")}
  </table>
  <div class="toc-foot">PNRC Pty Ltd&nbsp;&nbsp;|&nbsp;&nbsp;mail@pnrc.com.au&nbsp;&nbsp;|&nbsp;&nbsp;www.pnrc.com.au&nbsp;&nbsp;|&nbsp;&nbsp;02 6152 9199</div>
</div>

<!-- ============ 01 COVERING LETTER ============ -->
<div class="section" id="sec-01">
  <div class="kicker">Section 01</div>
  <h2>Covering Letter</h2>
  <div class="ref">Ref: ${e(c.ref_no)}</div>
  <div class="addr">
    <p>${e(c.contact_names)} – ${e(c.contact_title)}</p>
    <p>${e(c.legal_name)}</p>
    ${c.address_lines.map(l=>`<p>${e(l)}</p>`).join("")}
  </div>
  <p class="subject">Subject: ${e(c.subject)}</p>
  <p>We are pleased to present PNRC Pty Ltd’s proposal to provide managed finance operations and NDIS revenue management services to ${e(c.legal_end)}</p>
  <p>We appreciate the opportunity to support ${e(c.short_name)} and recognise the importance of establishing a finance function that provides not only reliable transaction processing, but also revenue integrity, financial visibility, operational accountability, and scalability.</p>
  <p>Our proposed engagement is designed as a managed finance operations model rather than a conventional bookkeeping or administrative outsourcing arrangement.</p>
  <p>The objective is to provide ${e(c.short_name)} with a dedicated finance operations capability that supports the organisation across the NDIS revenue lifecycle — from participant onboarding and claiming through to invoicing, reconciliation, receivables monitoring and management reporting.</p>
  <p>The engagement will focus on five interconnected areas:</p>
  <ul>
    <li>NDIS Revenue Operations</li><li>Financial Operations</li><li>Revenue &amp; Receivables Management</li><li>Process &amp; Systems Efficiency</li><li>Management Visibility &amp; Operational Support</li>
  </ul>
  <p style="margin-bottom:0">Our approach combines dedicated operational resources with appropriate senior oversight, structured workflows, and ongoing process improvement.</p>
  <p>The initial phase will focus on establishing the operating model, transitioning responsibilities, standardising processes and ensuring that the finance function is positioned to operate consistently and efficiently.</p>
  <p>Following this initial stabilisation period, the service model is designed to mature into a sustainable managed finance function with defined accountability, streamlined workflows and scalable resource capacity.</p>
  <p>We believe this approach will enable ${e(c.short_name)} to strengthen its financial operations while allowing management and operational teams to focus more closely on participant outcomes, service delivery, and organisational growth.</p>
  <p style="margin-bottom:0">We thank you for the opportunity to submit this proposal and look forward to establishing a long-term professional relationship with ${e(c.short_name)}.</p>
  <p style="margin-bottom:0">Regards,</p>
  <div class="sig">
    <img src="assets/signature.png">
    <div class="nm">Pulkit Raichura</div>
    <div class="ds">Director <b>PNRC Pty Ltd</b></div>
  </div>
  <span id="end-01"></span>
</div>

<!-- ============ 02 APPROACH ============ -->
<div class="section" id="sec-02">
  <div class="kicker">Section 02</div>
  <h2>Approach &amp; Methodology</h2>
  <p class="lead">Strengthening NDIS Reporting and Financial Operations</p>
  <div class="callout">
    <div class="title">Why it matters</div>
    <p>The optimisation of finance and accounting (F&amp;A) processes is necessary for all types and sizes of enterprises. A disciplined, well-governed claiming and reporting function protects revenue, reduces error, and frees your team to focus on service delivery.</p>
  </div>
  <p>PNRC will adopt a <strong>structured, commercially focused and outcomes-driven approach</strong> designed to strengthen ${e(c.short_poss)} finance operations while creating greater visibility, accountability and scalability across the organisation.</p>
  <ul class="pillars">
    <li><span class="pt">Optimise &amp; Integrate Processes</span><br>Establish consistent and efficient claiming, invoicing, reconciliation and revenue workflows across <strong>${e(c.systems)}</strong>, reducing duplication, improving data integrity and strengthening financial controls.</li>
    <li><span class="pt">Dedicated Operational Capability</span><br>Provide a dedicated and appropriately structured team with clear ownership, accountability and escalation pathways, supporting consistent service delivery and timely resolution of operational matters.</li>
    <li><span class="pt">Strengthen Financial Visibility</span><br>Provide management with timely and meaningful reporting, including weekly claiming insights and fortnightly aged receivables reporting, enabling earlier identification of exceptions, risks and opportunities.</li>
    <li><span class="pt">Drive Revenue &amp; Cash-Flow Discipline</span><br>Strengthen the end-to-end revenue cycle from participant onboarding and claiming through to invoicing, reconciliation and collections, supporting improved cash-flow visibility and revenue integrity.</li>
    <li><span class="pt">Continuously Improve &amp; Scale</span><br>Regularly review processes, resource requirements and systems as participant volumes and organisational complexity evolve, ensuring the operating model remains <strong>efficient, scalable and commercially sustainable</strong>.</li>
    <li><span class="pt">Strategic Finance Partnership</span><br>Look beyond transaction processing to identify opportunities for <strong>operational efficiency, cost optimisation, financial performance improvement and sustainable growth</strong>, positioning PNRC as an extension of management rather than simply a service provider.</li>
  </ul>
  <span id="end-02"></span>
</div>

<!-- ============ 03 OUR TEAM ============ -->
<div class="section" id="sec-03">
  <div class="kicker">Section 03</div>
  <h2>Our Team</h2>
  <div class="team">
  <h3>Continuous Capability Development</h3>
  <p>PNRC invests in the ongoing development of its people through technical training, knowledge sharing, and continuous professional development.</p>
  <p>This ensures our team remains aligned with relevant regulatory requirements, industry developments, systems, professional standards, and emerging better practices.</p>
  <p>We also promote internal knowledge sharing so that capability is not dependent on a single individual, and is supported by broader knowledge, systems, and methodologies of PNRC.</p>
  <h3>Professional Standards &amp; Confidentiality</h3>
  <p>As a managed service provider, PNRC understands that we operate as an extension of our clients' organisations.</p>
  <p>Our service delivery is built on a strong commitment to:</p>
  <ul class="circle">
    <li>Professionalism</li><li>Integrity</li><li>Confidentiality</li><li>Accountability</li><li>Quality assurance</li><li>Information security</li><li>Risk awareness</li><li>Continuous improvement</li>
  </ul>
  <p>We recognise the importance of protecting sensitive participant, financial and organisational information and maintaining appropriate professional safeguards throughout the engagement.</p>
  <h3>Our Commitment</h3>
  <p>Our objective is not simply to provide additional finance resources.</p>
  <p>PNRC aims to establish a <strong>dependable finance operations capability</strong> that integrates people, processes, systems, and oversight to support ${e(c.short_poss)} ongoing operational and financial requirements.</p>
  <p>Through this model, ${e(c.short_name)} gains access to a structured team environment with <strong>dedicated operational capacity, senior expertise, clear accountability, and the ability to scale as organisational requirements evolve</strong>.</p>
  </div>
  <div class="callout">
    <div class="title">Delivering Value through Partnership</div>
    <p>${e(c.legal_name)} will be assured that the engagement will be supported by a team that is competent, carefully selected, appropriately supervised, and committed to delivering consistent, high-quality outcomes. Beyond completing the scope of work, we aim to become a trusted professional partner who provides dependable advice, identifies opportunities for improvement, and contributes positively to the organisation's long-term success.</p>
  </div>
  <span id="end-03"></span>
</div>

<!-- ============ 04 SCOPE OF WORK ============ -->
<div class="section wide" id="sec-04">
  <div class="kicker">Section 04</div>
  <h2>Scope of Work</h2>
  <table class="scope"><colgroup><col class="c1"><col class="c2"><col class="c3"><col class="c4"></colgroup>
    <thead><tr><th colspan="2"></th><th>Roles and Responsibilities</th><th>Frequency</th></tr></thead>
    <tbody>
${scopeHTML(scopeRows)}
${c.resourcing_note ? `<tr class="noterow"><td colspan="4"><div class="callout"><div class="title">Resourcing note</div><p>${e(c.resourcing_note)}</p></div></td></tr>` : ""}
    </tbody>
  </table>
  ${c.resourcing_note ? `
  <div class="divider"></div>` : ""}
  <span id="end-04"></span>
</div>

<!-- ============ 05 FEES ============ -->
<div class="section flow wide" id="sec-05">
  <div class="keep">
  <div class="kicker">Section 05</div>
  <h2>Fees &amp; Invoice Terms</h2>
  <p class="fees-intro">We propose to charge <span class="ul">fortnightly </span>to complete all tasks as outlined in the defined scope of work, as set out below.</p>
${feeHTML(feeTables)}
  </div>
  ${timelineHTML(data.client||{}, data.timeline||[])}

  <div class="ct">
  <div class="ct-title">COMMERCIAL TERMS</div>
  <p>The proposed commercial structure is designed to provide ${e(c.short_name)} with a <strong>predictable and transparent managed services cost base</strong>, while allowing the service model to evolve in line with organisational growth, workload and performance requirements.</p>
  <ul>
    <li><strong>Fortnightly Invoicing:</strong> Fees are invoiced fortnightly in accordance with the agreed service allocation.</li>
    <li><strong>Initial Service Allocation:</strong> The proposed fees are based on the scope, transaction volumes, participant numbers, and resource requirements identified at the commencement of the engagement.</li>
    <li><strong>Annual Performance &amp; Fee Review:</strong> The engagement will be subject to an annual commercial and performance review. Subject to satisfactory service performance and the continued delivery of the agreed scope, PNRC proposes an <strong>annualised fee increase of 15%</strong> at the commencement of each successive service year. This adjustment reflects the ongoing investment in capability, resources, technology, professional development, and service delivery required to maintain and enhance the managed service.</li>
    <li><strong>Scope &amp; Volume Adjustment:</strong> Fees may be reviewed where participant numbers, transaction volumes, organisational complexity, or workload increase by <strong>10% or more</strong> beyond the assumptions underpinning the current service allocation. Any adjustment will be discussed and agreed with management prior to implementation.</li>
    <li><strong>Resource Allocation:</strong> The engagement will operate on an agreed resource allocation model. PNRC will manage the allocation of resources to maximise efficiency, continuity, and service outcomes within the agreed scope.</li>
    <li><strong>Additional Services:</strong> Requests for services outside the agreed scope will be assessed separately and, where approved, may be charged at PNRC's applicable blended hourly rate or under a separately agreed commercial arrangement.</li>
    <li><strong>Out-of-Scope Work:</strong> Material additional work, new service requirements or activities that represent a substantive change to the agreed engagement will be treated as a separate scope of work and agreed prior to commencement.</li>
    <li><strong>Source Information:</strong> The proposed fees assume that all information, documentation, system access, and other source materials provided by ${e(c.short_name)} are accurate, complete, and reasonably available for the performance of the services.</li>
    <li><strong>Data &amp; Process Remediation:</strong> Where material deficiencies, inconsistencies or historical issues are identified in source information, records, or systems, PNRC will raise these matters with management. Any remediation, reconstruction, historical reconciliation, or rectification work outside the agreed scope will be separately assessed and charged.</li>
    <li><strong>Accounting &amp; Technical Matters:</strong> Where matters arise requiring specialist accounting, tax, legal or other professional interpretation beyond the agreed scope, PNRC will identify the matter and discuss the appropriate course of action with management before undertaking additional work.</li>
  </ul>
  <p class="crp">Commercial Review Principle</p>
  <p class="crp-text">The objective of the commercial model is to maintain an appropriate alignment between <strong>service capacity, organisational requirements, performance and commercial value</strong>.</p>
  </div>
  <span id="end-05"></span>
  <div class="ct"><p>Accordingly, the engagement will be reviewed periodically to ensure that the resources and service model remain appropriate for ${e(c.short_poss)} evolving requirements, while providing PNRC with a sustainable basis to continue delivering a high-quality managed finance function.</p></div>
</div>

<!-- ============ 06 TERMS & CONDITIONS ============ -->
<div class="section flow tc wide" id="sec-06">
<div class="keep">
  <div class="kicker">Section 06</div>
  <div class="tc-title">Terms &amp; Conditions</div>
  <h4>1. Engagement &amp; Scope</h4>
  <p>PNRC Pty Ltd will provide the managed finance services and related operational support described in this proposal, together with any services subsequently agreed in writing by both parties.</p>
  <p>The engagement is structured as an ongoing managed services arrangement, with PNRC providing dedicated resources, operational oversight and professional support aligned to ${e(c.short_poss)} requirements.</p>
  <p>The scope is intended to provide flexibility in how resources are allocated across the agreed service requirements. Specific activities may therefore evolve over time as operational priorities, participant volumes, systems and business requirements change, provided they remain within the overall scope of the engagement.</p>
  <p>Services that materially extend beyond the agreed scope will be subject to prior discussion, approval and, where applicable, additional fees.</p>
  </div>
  <h4>2. Service Commencement &amp; Term</h4>
  <p class="blk">${c.commencement_html}</p>
  <p>The engagement is intended to operate as an ongoing managed services relationship, allowing PNRC and ${e(c.short_name)} to progressively refine processes, resource allocation and service delivery as the organisation evolves.</p>
  <p>Either party may terminate the engagement by providing <strong>six weeks' written notice</strong>.</p>
  <p>All services delivered up to the effective termination date will be invoiced and remain payable in accordance with the agreed commercial terms.</p>
  <h4>3. Fees &amp; Payment</h4>
  <p>PNRC will issue invoices <strong>fortnightly</strong> in accordance with the agreed fee structure.</p>
  <p style="margin-bottom:0">Invoices are payable within <strong>seven days</strong> of issue.</p>
  <p>Where an invoice remains outstanding beyond the applicable payment period, PNRC may apply interest at a rate of <strong>10% per annum</strong> on overdue amounts and, where appropriate, suspend or reduce services until outstanding amounts are brought up to date.</p>
  <p>Any suspension of services will not affect the client's obligation to pay fees for services already delivered.</p>
  <h4>4. Resource Allocation &amp; Service Performance</h4>
  <p>PNRC will manage the allocation of its resources to support efficient delivery of the agreed services.</p>
  <p>The service model is designed around <strong>capacity, accountability, service quality and continuous improvement</strong>, rather than a rigid allocation of individual tasks.</p>
  <p>PNRC will monitor the operational requirements of the engagement and may adjust internal resource allocation where reasonably required to maintain service continuity and performance.</p>
  <p>The parties may periodically review service performance, workload, resourcing and priorities to ensure that the operating model remains commercially and operationally appropriate.</p>
  <h4>5. Client Responsibilities</h4>
  <p>Effective delivery of the engagement is dependent upon ${e(c.short_name)} providing PNRC with timely access to:</p>
  <ul>
    <li>Relevant systems and platforms</li><li>Accurate and complete financial and participant information</li><li>Required documentation and supporting records</li><li>Appropriate approvals and authorisations</li><li>Relevant personnel and management contacts</li><li>Timely responses to queries and exceptions</li>
  </ul>
  <p>PNRC will not be responsible for delays, errors or additional costs arising from incomplete, inaccurate, delayed or unavailable information or approvals outside PNRC's control.</p>
  <h4>6. Indemnity</h4>
  <p>${e(c.short_name)} indemnifies PNRC against claims, losses, damages, liabilities and reasonable costs arising from the client's breach of the agreement, negligence, unlawful conduct or misuse of PNRC deliverables, except to the extent caused by PNRC's negligence or breach.</p>
  <p>PNRC indemnifies ${e(c.short_name)} against claims, losses or damages arising directly from PNRC's negligence, material breach of the agreement or infringement of third-party intellectual property rights.</p>
  <h4>7. Limitation of Liability</h4>
  <p>To the maximum extent permitted by law, PNRC's aggregate liability arising from or in connection with the engagement will be limited to the total fees paid by ${e(c.short_name)} to PNRC during the <strong>12 months preceding the event giving rise to the claim</strong>.</p>
  <p>PNRC will not be liable for indirect, consequential, special or exemplary loss, including loss of profits, revenue, business opportunity, goodwill or data, except to the extent such limitation is prohibited by law.</p>
  <p>Nothing in these terms is intended to exclude or limit any liability that cannot lawfully be excluded or limited.</p>
  <h4>8. Intellectual Property</h4>
  <p style="margin-bottom:0">${e(c.short_name)} retains ownership of all information, records, data and materials provided to PNRC.</p>
  <p>Subject to full payment of all applicable fees, deliverables specifically developed for ${e(c.short_name)} as part of the engagement will belong to the client.</p>
  <p>PNRC retains ownership of its pre-existing intellectual property, methodologies, processes, systems, know-how, templates, frameworks and generic tools developed or used in delivering the services.</p>
  <p>PNRC may continue to use such generic methodologies, tools and knowledge for other clients, provided that no confidential or proprietary information belonging to ${e(c.short_name)} is disclosed or incorporated.</p>
  <h4>9. Confidentiality &amp; Information Management</h4>
  <p>Both parties will maintain the confidentiality of all non-public, commercially sensitive and confidential information obtained during the engagement.</p>
  <p>Confidential information will only be used for the purposes of delivering or receiving the agreed services and will not be disclosed to third parties except:</p>
  <ul>
    <li>With appropriate authorisation</li><li>Where required by law or regulatory obligation</li><li>Where disclosure is reasonably necessary to professional advisers or service providers subject to appropriate confidentiality obligations</li>
  </ul>
  <p>PNRC will maintain appropriate professional safeguards relating to the handling and protection of client information.</p>
  <h4>10. Use of Artificial Intelligence (AI) Tools</h4>
  <p>We may use secure, approved AI tools to support the delivery of our services. Your information is handled in line with the Privacy Act 1988 (Cth) and this agreement, is not entered into publicly available AI tools, and is not used to train AI models. All AI-assisted work is reviewed by our team.</p>

  <h4>11. Insurance &amp; Risk Management</h4>
  <p>PNRC maintains insurance coverage appropriate to the nature and scale of the services provided, including:</p>
  <ul>
    <li><strong>Public Liability:</strong> $20 million</li><li><strong>Professional Indemnity:</strong> $5 million</li><li><strong>Cyber Insurance:</strong> $2 million</li>
  </ul>
  <p>Certificates of Currency and relevant policy information can be provided upon request, subject to applicable confidentiality requirements.</p>
  <h4>12. Dispute Resolution</h4>
  <p>The parties will seek to resolve any dispute promptly and commercially through good-faith discussions between appropriate representatives.</p>
  <p>Where a matter cannot be resolved through negotiation, the parties will consider mediation with an independent mediator mutually agreed by the parties before commencing formal proceedings, except where urgent legal or protective action is required.</p>
  <h4>13. Force Majeure</h4>
  <p>Neither party will be liable for delay or failure to perform its obligations to the extent caused by circumstances beyond its reasonable control.</p>
  <p>Such circumstances may include natural disasters, government action, significant technology or system failures, cyber incidents, telecommunications disruptions, pandemics or other events materially affecting the ability to perform the services.</p>
  <h4>14. Professional &amp; Operational Limitations</h4>
  <p>The engagement is intended to provide managed finance operations and related professional support.</p>
  <p>Unless expressly agreed in writing, PNRC does not provide:</p>
  <ul>
    <li>External audit or assurance services</li><li>Guarantees of financial statement accuracy</li><li>Guarantees of NDIS claiming outcomes or regulatory decisions</li><li>Specialist legal advice</li><li>Specialist tax advice</li><li>Independent valuation or forensic services</li><li>Specialist clinical advice</li><li>Services requiring a regulated professional outside the agreed scope</li>
  </ul>
  <p>PNRC will identify matters requiring specialist advice where they arise and may recommend an appropriately qualified external adviser.</p>
  <h4>15. Reliance on Information</h4>
  <p>PNRC will rely on information, records, systems and documentation provided by ${e(c.short_name)} and relevant third parties in performing the engagement.</p>
  <p>PNRC does not independently verify the completeness or accuracy of all information provided unless such verification is expressly included within the agreed scope.</p>
  <p>Where material inconsistencies, historical issues or data-quality concerns are identified, PNRC will bring these to management's attention.</p>
  <p>Any substantial remediation, reconstruction, historical reconciliation or rectification work will be assessed separately and may be subject to additional fees.</p>
  <h4>16. Continuous Improvement &amp; Review</h4>
  <p style="margin-bottom:0">The managed services model is intended to evolve with ${e(c.short_name)}.</p>
  <p>PNRC and management may periodically review:</p>
  <ul>
    <li>Service performance</li><li>Workload and transaction volumes</li><li>Participant growth</li><li>Resource requirements</li><li>Process efficiency</li><li>Service priorities</li><li>Financial and operational requirements</li><li>Opportunities for automation or systems improvement</li>
  </ul>
  <p>The purpose of these reviews is to ensure the engagement continues to provide <strong>appropriate capacity, commercial value and measurable operational benefit</strong> as the organisation develops.</p>
  <span id="end-06"></span>
</div>

<!-- ============ 07 ISO CERTIFICATION (certificates overlaid from assets/certificates) ============ -->
${certHTML()}

<!-- ============ 08 CONCLUSION ============ -->
<div class="section accept" id="sec-08">
  <div class="kicker">Section 08</div>
  <h2>Conclusion &amp; Acceptance</h2>
  <p>We believe our understanding of the engagement and proposed work allocation aligns with the requirements of ${e(c.legal_end)} Acceptance of this proposal confirms the client’s agreement to the scope of services, commercial arrangements and terms and conditions outlined herein.</p>
  <p>We look forward to establishing a <strong>long-term strategic partnership</strong> with ${e(c.short_name)}, extending beyond the delivery of day-to-day finance operations. Our objective is to provide ongoing <strong>strategic financial and operational support, commercial insight and efficiency advice</strong> that enables management to make informed decisions, strengthen performance and identify opportunities for sustainable growth.</p>
  <p>As the industry continues to evolve, we aim to work alongside ${e(c.short_name)} so that the organisation remains <strong>financially sustainable, commercially successful and operationally efficient</strong>, and to build a partnership that delivers meaningful and measurable value over the long term.</p>
  <table class="sign-grid"><tr>
    <td class="a"><div class="lbl">From:</div><div class="org">PNRC Pty Ltd</div><div class="line"><img src="assets/signature.png"></div><div class="nm">Pulkit Raichura</div><div class="ds">Director</div></td>
    <td class="b"><div class="lbl">For:</div><div class="org">${e(c.legal_name)}</div><div class="line"></div><div class="nm">${e(c.contact_names)}</div><div class="ds">${e(c.contact_title)}</div></td>
  </tr></table>
  <span id="end-08"></span>
</div>

<!-- ============ 09 CONTACT ============ -->
<div class="back" id="sec-09">
  <img src="assets/logo.png">
  <div class="kick">Section 09</div>
  <h2>Reach Out to Us</h2>
  <div class="tag">Partner with us to accelerate your business growth and stand out as the best in your field.</div>
  <div class="lbl" style="top:274.5pt">Email &amp; Web</div><div class="v" style="top:289.35pt">mail@pnrc.com.au<br>www.pnrc.com.au</div>
  <div class="lbl" style="top:334.7pt">Phone</div><div class="v" style="top:349.55pt">02 6152 9199&nbsp;&nbsp; /&nbsp;&nbsp; 0412 929 063</div>
  <div class="lbl" style="top:378.5pt">Offices</div><div class="v off" style="top:393.45pt">12 Kerry Road, Acacia Ridge QLD 4110<br>1 Maitland Place, Norwest NSW 2153<br>Suite 19, Level 2, 7 Neptune St, Woden ACT 2606</div>
  <span id="end-09"></span>
</div>

`;
};
window.PROPOSAL_TOC = TOC;
})();
