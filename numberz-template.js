/* Numberz Insight engagement proposal template – fixed text & layout. Designed and developed by Kalpana Zala */
(function(){
const e = s => String(s ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const rich = s => e(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const lines = s => String(s ?? "").split(/\r?\n/).map(x => x.replace(/^\s*[•\-*]\s*/, "").trim()).filter(Boolean);
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const ord = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
function dates(v){
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || ""));
  if (!m) return { us: e(v), ack: e(v) };
  const y = +m[1], mo = MONTHS[+m[2] - 1], d = +m[3];
  return { us: `${mo} ${d}, ${y}`, ack: `${ord(d)} ${mo}, ${y}` };
}
function firstNames(names){
  return String(names || "").split(/\s*(?:,|&|\band\b)\s*/i).map(s => s.trim().split(/\s+/)[0]).filter(Boolean).join(/&/.test(String(names||"")) ? " & " : " and ");
}
window.ENGAGEMENT_TOC = [["Service Summary","eng-ss","Scope of services for the financial year and monthly invoicing"],["Payment Schedule","eng-ps","Total fee, GST and billing basis"],["General Terms and Conditions Agreement Summary","eng-tc","Engagement letter, terms, confirmation and acknowledgment"]];

window.buildEngagementBody = function(data){
  const cl = data.client || {}, g = data.eng || {};
  const legal = String(cl.legal_name || "Client Pty Ltd").trim();
  const C = e(legal.toUpperCase());
  const Cs = e(legal.toUpperCase().replace(/\.$/, ""));
  const abn = String(g.abn || "").trim();
  const abnTxt = abn ? ` (ABN: ${e(abn)})` : "";
  const abnCover = abn ? `(ABN:${e(abn)})` : "";
  const dt = dates(g.effective_date);
  const contacts = String(cl.contact_names || "").trim();
  const sal = String(g.salutation || "").trim() || firstNames(contacts) || "Sir/Madam";
  const services = lines(g.services), notes = lines(g.notes);
  const year = new Date().getFullYear();
  const copy = "Copyright © 2023 NUMBERZ INSIGHT Pty. Ltd. - All Rights Reserved.";
  const copyIn = "Copyright © 2023 NUMBERZ INSIGHT Pty. Ltd. - All Rights Reserved";
  return `
<!-- cover -->
<div class="cover">
  <div class="logo-run"><img src="assets/numberz-logo.jpg" alt="Numberz Insight"></div>
  <div class="ftr-run"><div class="bar">${e(copyIn)}</div></div>
  <div class="cv-for">Proposal for</div>
  <div class="cv-name">${C}</div>
  <div class="cv-rule"></div>
  ${abnCover ? `<div class="cv-abn">${abnCover}</div>` : ""}
  <div class="cv-date">Effective Date: ${dt.us}</div>
  <div class="cv-copy">${e(copy)}</div>
</div>

<!-- contents -->
<div class="pg toc">
  <div class="toc-box">
    <div class="toc-title">Table Of Contents</div>
    ${window.ENGAGEMENT_TOC.map((t,i) => `<a class="toc-item" href="#${t[1]}"><span class="toc-n">${String(i+1).padStart(2,"0")}</span><span class="toc-txt"><span class="toc-t">${e(t[0])}</span><span class="toc-d">${e(t[2]||"")}</span></span><span class="toc-p" data-ref="#${t[1]}"></span></a>`).join("")}
    <div class="toc-note">Prepared for ${C}${abn ? ` (ABN: ${e(abn)})` : ""}</div>
  </div>
</div>

<!-- service summary -->
<div class="pg" id="eng-ss">
  <h2 class="st">Service Summary</h2>
  <div class="parties">NUMBERZ INSIGHT and ${C}<span class="abn">${abn ? ` (ABN: <b>${e(abn)}</b>)` : ""}</span></div>
  <p class="scope-h">SCOPE OF SERVICES TO BE RENDERED BY NUMBERZ INSIGHT to ${C}${g.fy ? ` - Financial Year ${e(g.fy)}` : ""}</p>
  ${g.service_heading ? `<p class="svc-h">${rich(g.service_heading)}</p>` : ""}
  <ul class="svc">${services.map(s => `<li>${rich(s)}</li>`).join("")}</ul>
  ${g.monthly_line ? `<p class="monthly">${rich(g.monthly_line)}</p>` : ""}
  ${notes.length ? `<p class="add-h">${e(g.notes_heading || "Additional Services and Conditions:")}</p>
  <ul class="notes">${notes.map(s => `<li>${rich(s)}</li>`).join("")}</ul>` : ""}
</div>

<!-- payment schedule -->
<div class="pg" id="eng-ps">
  <h2 class="st ps">Payment Schedule</h2>
  ${g.past_note ? `<p class="past"><span class="ico">i</span>${rich(g.past_note)}</p>` : ""}
  <table class="pay">
    <tr class="r1"><td><span class="amt">${e(g.amount || "")}</span> <span class="gst">${e(g.gst_text || "")}</span></td></tr>
    <tr class="r2"><td>NUMBERZ INSIGHT and ${C}${abnTxt}</td></tr>
    <tr class="r3"><td>${rich(g.billing || "")}</td></tr>
  </table>
  <div class="pay-terms">
  <h4>BILLING</h4>
  <p>Services may be billed on a fixed rate or hourly billing rate, as indicated herein. Where we cannot provide a fixed rate quote, we will quote an hourly rate in cases of project work where it is difficult to define the scope of the service required. In the case where you have been quoted an estimate based on an hourly rate, NUMBERZ INSIGHT will inform ${C} of the amount of time used before we issue the final bill and collect payment. Our professional fees will be based on our regular billing rates, plus direct out-of-pocket expenses, and applicable GST, and are due when rendered. Fees for additional services will be established separately.</p>

  <h4>INVOICING AND PAYMENT</h4>
  <p>We will submit our bill(s) as indicated herein. If an extension of our services is requested, we will discuss our fee arrangements at that time. Plan implementation as well as plan monitoring and updating, if needed, are separate engagements. If you choose one of these additional services, a separate engagement letter will be provided. These services will be billed separately.</p>
  <p>We reserve the right to suspend our services or to withdraw from this engagement if any of our invoices are deemed delinquent. If any collection action is required to collect unpaid balances due to us, you agree to reimburse us for our costs of collection, including lawyers' fees.</p>

  </div>
</div>

<!-- terms -->
<div class="pg tc" id="eng-tc">
  <h2 class="st">General Terms and Conditions</h2>
  <div class="addr">${contacts ? `${e(contacts)}<br>` : ""}${cl.contact_title ? `${e(cl.contact_title)}<br>` : ""}${C}</div>
  <p class="dear">Dear ${e(sal)},</p>
  <p class="el">ENGAGEMENT LETTER between Numberz Insight and ${C}</p>
  <p>This is to confirm our understanding of the terms and objectives of our engagement and the nature and limitations of the services we will provide.</p>
  <p><b>"Client"</b> or <b>"you"</b> means the entity, acquiring goods or services from us in the Engagement Letter.</p>
  <p><b>"Engagement Letter"</b> means this document including the Terms and Conditions, schedules and annexures set out herein.</p>
  <p><b>"Services"</b> means the scope of the services specified in the Proposal, Engagement Letter, or as varied in accordance with these Terms and Conditions.</p>

  <h3>PURPOSE, SCOPE, AND OUTPUT OF THE ENGAGEMENT</h3>
  <p>Numberz Insight will provide professional services at your request. We will provide the Services to you in accordance with the relevant professional and ethical standards. The details of the services provided in this agreement are detailed herein.</p>
  <p>Unless otherwise stated herein, the Services covered by this engagement do not include audit or review services, therefore, no assurance will be provided. Unless agreed with you, the Services will not include specific identification of fraud or other illegal acts. If we do identify such acts or omissions, we will inform you. Before doing so, we will notify you as soon as practicable that we have identified any instances of fraud or illegal acts/omissions.</p>

  <h3>UNANTICIPATED SERVICES</h3>
  <p>Only the services which are listed in the attached schedules are included within the scope of our instructions. If there is additional work that you wish us to carry out that is not listed in the schedule, any additional work will be quoted to you before the commencement of said additional work. Once the scope of the additional work is agreed upon, we will issue an additional or updated letter of engagement via our online proposal system and will ask you to sign the new agreement before we commence the new work.</p>
  <p>Furthermore, ${C} will agree that if an unanticipated need arises (such as an audit, an amended tax return or a personal financial statement required as part of a loan agreement), this additional work will be performed only after arriving at a mutually agreed-upon price and a Change of Service Request is accepted with a digital signature.</p>

  <h3>SERVICE AND PRICE GUARANTEE</h3>
  <p>NUMBERZ INSIGHT will always stand behind the quality and professional nature of the services that we offer. If at any point you are not completely satisfied with the services we have performed, we encourage you to bring this to our attention immediately. We'd love the opportunity to correctly address your concerns and allow us a chance to win your trust back and prevent similar problems from happening in the future.</p>
  <p>If you are still not satisfied with the outcome of our services, we will work towards a mutual agreement regarding the payment for services completed. As an example, we may agree to either forgive the related payment or accept a portion of the originally agreed price that reflects your level of satisfaction.</p>
  <p>Our advice and information are for your sole use, and we accept no responsibility to any third party unless we have expressly agreed in the engagement letter that a specified third party may rely on our work.</p>

  <h3>OWNERSHIP OF DOCUMENTS</h3>
  <p>All original documents obtained from the client arising from the engagement shall remain the property of the client. However, we reserve the right to make a reasonable number of copies of the original documents for our records.</p>

  <h3>CLIENT RESPONSIBILITIES AND WARRANTIES</h3>
  <p>In conducting this engagement, information acquired by us during the engagement is subject to strict confidentiality requirements. That information will not be disclosed by us to other parties except as required to provide the Services; as allowed for by law; or with your express written consent.</p>
  <p>The Client is responsible for the reliability, accuracy and completeness of the accounting records, particulars and information provided and disclosure of all material and relevant information. Clients are also responsible for providing us with such materials and relevant information in a timely manner so that we may provide our Services to you in a timely manner. Clients are required to arrange for reasonable access by us to relevant individuals and documents and shall be responsible for both the completeness and accuracy of the information supplied to us. Any advice given to the Client is only an opinion that is based on our knowledge of the Client's particular circumstances and is informed by the information, materials, account records and particulars provided to us by the Client.</p>
  <p>You agree that we are entitled to rely on the accuracy and completeness of any information you provide us under this agreement and to provide our services to you. NUMBERZ INSIGHT accepts no liability or responsibility for any loss, damage, claim or expense that you may suffer because of you providing us with inaccurate, incomplete, incorrect data or untimely accounting records, particulars or information, and you waive and release us from any and all such liability.</p>
  <p>You agree to pay NUMBERZ INSIGHT the Fees in accordance with the Billing Schedule set out in this agreement.</p>
  <p>You warrant that you have not relied on any representations or warranties made by NUMBERZ INSIGHT in respect of the Services which have not been expressly set out in this agreement.</p>

  <h3>OUTSOURCED SERVICES</h3>
  <p class="tight">We may involve third-party contractors or outsourced service providers in providing various aspects of your accounting work. These services may include:</p>
  <ul class="dots"><li>Accounting file preparation and/or data entry into our accounting systems</li><li>Auditing of accounts (including Self-Managed Super Funds)</li><li>Hosting of data on cloud-based servers.</li></ul>
  <p>Acceptance of our services in conjunction with this engagement document indicates your acceptance of the use of outsourced services as described above. Where the outsourced service requires the disclosure of personal information to an overseas recipient, a consequence of your consent is that NUMBERZ INSIGHT will be required to take reasonable steps to ensure that Australian Privacy Principles are complied with by the overseas recipients of the Personal Information.</p>
  <p>NUMBERZ INSIGHT has taken all available measures to ensure the security and privacy of your data is protected and follows the notifiable data breaches scheme as outlined in the Privacy Act 1988.</p>

  <h3>USE OF ARTIFICIAL INTELLIGENCE (AI) TOOLS</h3>
  <p>We may use secure, approved AI tools to support the delivery of our services. Your information is handled in line with the Privacy Act 1988 (Cth) and this agreement, is not entered into publicly available AI tools, and is not used to train AI models. All AI-assisted work is reviewed by our team.</p>

  <h3>LIMITATION OF LIABILITY</h3>
  <p>Our liability is limited by a scheme approved under Professional Standards Legislation. Further information on the scheme is available from the Professional Standards Council's website: https://www.psc.gov.au/.</p>

  <h3>TERMINATION OF THIS ENGAGEMENT</h3>
  <p>Subject to any statutory provisions that apply to the Services, and unless otherwise outlined in this Terms document, either party may terminate this engagement at any time by giving 28 days written notice to the other. Either party may terminate this engagement immediately if the other commits any material or persistent breach of its obligations under this agreement, in particular the Terms and Conditions set out in the Engagement Letter (which, in the case of a breach capable of remedy, has not been remedied within 7 days of discovery by the party in breach), or if the other becomes insolvent.</p>
  <p class="tight">In addition, we may terminate this engagement on reasonable notice if any of the following circumstances occur:</p>
  <ul class="dots"><li>You fail to pay our accounts on time;</li><li>You fail to provide us with the requested information;</li><li>You fail to provide us with adequate instructions;</li><li>Your instructions involve acting contrary to the interests of another client;</li><li>A conflict of interest has arisen or it is not appropriate for us to continue to act on your behalf;</li><li>We are no longer able to provide all or part of the Services to you because of applicable auditor independence rules or legislation without ceasing to be independent in relation to an audit client; or</li><li>For any other reasonable and just cause.</li></ul>
  <p>In addition to our other rights, upon termination you will be required to pay our charges for work done, and for any expenses incurred up to the date of termination together with our reasonable costs and expenses incurred in connection with the early termination of this engagement.</p>
  <p>Termination of this engagement is without prejudice to any rights that may have accrued before termination. The Terms and Conditions of this agreement which expressly or by implication are intended to survive its termination or expiry will survive and continue to bind the parties.</p>

  <h3>FORCE MAJEURE</h3>
  <p>Neither party will be liable to the other for any delay or failure to fulfil their obligations under this agreement if that delay and/or failure arises from causes beyond their control, including but not limited to fire, floods, acts of God, acts or regulations of any government or supranational authority, war, riot, terrorist activities, strikes, lockouts and industrial disputes.</p>

  <h3>ELECTRONIC COMMUNICATIONS</h3>
  <p>You agree that we will communicate with each other by electronic means such as e-mail, SMS etc. We and you each recognise that e-mail and the internet are inherently insecure, that emails and data can become corrupted, are not always delivered promptly (or at all) and that other methods of communication may be appropriate. In addition, the internet is prone to viruses.</p>
  <p>We and you each recognise these hazards and so each of us will be responsible for protecting our own systems and interests and neither of you nor we will be responsible to the other on any basis for any loss or damage in any way arising from the use of electronic communication.</p>

  <h3>PRIVACY ACT</h3>
  <p>We may collect Personal Information about your representatives, your clients, and others when we provide services to you. If we do, you agree to work with us to ensure that we both meet the obligations that we each may have under the Privacy Act 1988 (Cth) (as amended) (Privacy Act). The obligations may include notifying the relevant person to whom the personal information relates of who we are and how we propose to use their personal information. Where you have collected personal information, you confirm that you have collected the personal information in accordance with the Privacy Act, that you are entitled to provide this personal information to us and that we may use and disclose the personal information for the purpose/s we provide our services to you. We will handle personal information in accordance with the Privacy Act.</p>
</div>

<!-- confirmation -->
<div class="pg conf">
  <h3 class="first">CONFIRMATION OF TERMS</h3>
  <p class="tight">Please review and digitally sign this letter below to indicate that it is in accordance with your understanding of the arrangements. This letter will be effective for future years unless we advise you of any change.</p>
  <p class="tight">Yours sincerely,</p>
  <img class="sig" src="assets/signature.png" alt="">
  <div class="who">Pulkit Raichura<br>Client Service Manager<br>Numberz Insight</div>

  <h3>ACKNOWLEDGMENT OF TERMS OF ENGAGEMENT</h3>
  <p>By signing below, I confirm I have the authority to contract on behalf of ${Cs}. I hereby agree to the terms of engagement dated ${dt.ack} of NUMBERZ INSIGHT as set out above in this letter of engagement.</p>
  <div class="sign-space"></div>
  <div class="who client">${contacts ? `${e(contacts)}<br>` : ""}${e(cl.contact_title || "Director")}<br>${C}${abn ? ` (ABN:${e(abn)})` : ""}</div>
</div>
`;
};
})();
