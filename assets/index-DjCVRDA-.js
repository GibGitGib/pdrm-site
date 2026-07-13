(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const d={bilateral:{label:"Bilateral",eyebrow:"Shared accountability",title:"Two people. One neutral record.",body:"Both parties log. Both parties see. Neither can rewrite the other’s history. The relationship stays balanced because visibility always runs both ways.",roleA:"Role A",roleB:"Role B",center:"Shared goal",points:["Equal visibility","Immutable entries","Symmetric consent"]},unilateral:{label:"Unilateral",eyebrow:"Proof infrastructure",title:"Build clarity before conflict.",body:"Create a private, timestamped record of what happened. When clarity matters, export a portable account that never pretends to be more than self-reported proof.",roleA:"You",roleB:"Portable export",center:"Objective log",points:["Solo by default","Evidence attached","Clear watermarking"]},transition:{label:"Transition",eyebrow:"Trust can grow",title:"Start solo. Share by consent.",body:"A unilateral record can become a shared pair only when the other person opts in. History is preserved, permissions stay equal, and either party can end sharing.",roleA:"Solo record",roleB:"Invited partner",center:"Mutual opt-in",points:["No forced sharing","History preserved","Revocation ends both views"]}},h=[["01","Money Ladder","Partners","Financial health","Live"],["02","Help Ladder","Therapist + patient","Mental health progress","Live"],["03","Recovery Ladder","Sponsor + person","Sobriety","Next"],["04","Growth Ladder","Mentor + mentee","Career growth","Planned"],["05","Coach Ladder","Coach + client","Fitness + life goals","Planned"],["06","Shield Ladder","Advocate + individual","Protective records","Planned"]],v=[["01","Both people log","Accountability is bidirectional. No one person holds the clipboard."],["02","Both people see","There are no hidden dashboards, secret scores, or admin-only truths."],["03","Payment is not permission","The payer never receives enhanced access to another person’s data."],["04","Facts stay separate","Objective events lead. Emotional context is optional and always self-reported."],["05","Consent runs both ways","If sharing is revoked, the connection ends symmetrically for both parties."]],u=[["Is PDRM a monitoring tool?","No. PDRM is designed to remove one-way surveillance. Both people receive the same view, and payment never creates additional visibility."],["Can someone edit my entries?","No. Entries are immutable after creation, and neither person can edit the other’s record. Every write is auditable."],["What happens when sharing ends?","The pair connection ends for both people. Neither side keeps a private window into the other person’s future activity."],["Are exports considered legal evidence?","No. Every export carries a permanent notice that it is a self-reported personal record, is unverified, and is not a legal document."]];document.querySelector("#app").innerHTML=`
  <header class="site-header" data-header>
    <a class="brand" href="#top" aria-label="PDRM home">
      <span class="brand-mark" aria-hidden="true"><i></i><i></i></span>
      <span>PDRM</span>
    </a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="primary-nav">
      <span class="sr-only">Toggle menu</span><i></i><i></i>
    </button>
    <nav id="primary-nav" class="primary-nav" aria-label="Primary navigation">
      <a href="#model">How it works</a>
      <a href="#principles">Principles</a>
      <a href="#surfaces">Products</a>
      <a href="#security">Safety</a>
    </nav>
    <a class="header-cta" href="#platform">Explore the platform <span>↗</span></a>
  </header>

  <main id="main">
    <section class="hero" id="top">
      <div class="hero-aura aura-one"></div>
      <div class="hero-aura aura-two"></div>
      <div class="hero-copy reveal">
        <p class="kicker"><span></span> Power Dynamic Relationship Management</p>
        <h1>Shared truth.<br><em>Balanced power.</em></h1>
        <p class="hero-deck">Accountability works better when no one holds the clipboard. PDRM gives two people one objective, immutable record—with equal visibility by design.</p>
        <div class="hero-actions">
          <a class="button button-light" href="#model">See how it works <span>→</span></a>
          <a class="text-link" href="#principles">Read our principles <span>↓</span></a>
        </div>
      </div>
      <div class="hero-visual reveal" aria-label="Two equal participants connected to one shared record">
        <div class="orbit orbit-a"></div>
        <div class="orbit orbit-b"></div>
        <div class="person-node node-a"><span>A</span><small>Logs</small></div>
        <div class="person-node node-b"><span>B</span><small>Logs</small></div>
        <div class="truth-core">
          <span class="core-pulse"></span>
          <strong>ONE<br>RECORD</strong>
          <small>equal visibility</small>
        </div>
        <p class="visual-note note-left">Neither can edit<br>the other</p>
        <p class="visual-note note-right">Both see<br>the same truth</p>
      </div>
      <div class="hero-marquee" aria-hidden="true">
        <div>IMMUTABLE RECORDS <b>✦</b> EQUAL VISIBILITY <b>✦</b> CONSENT BY DESIGN <b>✦</b> IMMUTABLE RECORDS <b>✦</b> EQUAL VISIBILITY <b>✦</b> CONSENT BY DESIGN <b>✦</b></div>
      </div>
    </section>

    <section class="intro-section" id="platform">
      <div class="section-number">01 / THE SHIFT</div>
      <div class="intro-heading reveal">
        <p class="eyebrow">Accountability, redesigned</p>
        <h2>No judge.<br>No defendant.<br><span>Just the record.</span></h2>
      </div>
      <div class="intro-copy reveal">
        <p>Traditional accountability points one way: boss to employee, therapist to patient, sponsor to sponsee.</p>
        <p>PDRM changes the geometry. Both people contribute. Both people are accountable. The platform observes the shared goal—not who holds more power.</p>
      </div>
      <div class="shift-diagram reveal" aria-hidden="true">
        <div class="old-model">
          <small>OLD MODEL</small><span class="old-a">AUTHORITY</span><i>→</i><span class="old-b">SUBJECT</span>
        </div>
        <div class="shift-arrow">BECOMES <b>↓</b></div>
        <div class="new-model"><span>A</span><strong>SHARED<br>GOAL</strong><span>B</span></div>
      </div>
    </section>

    <section class="model-section" id="model">
      <div class="section-heading reveal">
        <div><p class="eyebrow">One engine, three ways in</p><h2>Choose the shape<br>of accountability.</h2></div>
        <p>PDRM supports an active pair, an individual building a record, and the consent-based path between them.</p>
      </div>
      <div class="mode-tabs" role="tablist" aria-label="PDRM modes">
        ${Object.entries(d).map(([e,a],t)=>`<button role="tab" id="tab-${e}" aria-selected="${t===0}" aria-controls="mode-panel" data-mode="${e}"><span>0${t+1}</span>${a.label}</button>`).join("")}
      </div>
      <div class="mode-panel" id="mode-panel" role="tabpanel" aria-live="polite"></div>
    </section>

    <section class="principles-section" id="principles">
      <div class="section-number">02 / THE RULES</div>
      <div class="principles-title reveal">
        <p class="eyebrow">Five non-negotiables</p>
        <h2>Trust isn’t a feature.<br><span>It’s the architecture.</span></h2>
      </div>
      <div class="principle-list">
        ${v.map(([e,a,t])=>`<article class="principle reveal"><span>${e}</span><h3>${a}</h3><p>${t}</p><i>↗</i></article>`).join("")}
      </div>
    </section>

    <section class="layers-section">
      <div class="layer-card objective reveal">
        <p class="card-label">PRIMARY LAYER / OBJECTIVE</p>
        <h2>What happened?</h2>
        <div class="entry-card">
          <div class="entry-head"><span>ROLE B</span><time>Today · 9:42 AM</time></div>
          <p>Attended the meeting. 30 minutes.</p>
          <div class="entry-meta"><span>✓ Timestamped</span><span>⌁ Immutable</span></div>
        </div>
        <p class="layer-copy">Actions, milestones, setbacks, and evidence form the neutral record.</p>
      </div>
      <div class="layer-card emotional reveal">
        <p class="card-label">OPTIONAL LAYER / EMOTIONAL</p>
        <h2>How did it feel?</h2>
        <div class="entry-card">
          <div class="entry-head"><span>SELF-REPORT</span><time>Private authorship</time></div>
          <p>Felt anxious before the meeting but glad I went.</p>
          <div class="entry-meta"><span>◎ Self-described</span><span>◌ Separate layer</span></div>
        </div>
        <p class="layer-copy">Emotional context sits beside the facts. No one can narrate another person’s state.</p>
      </div>
    </section>

    <section class="surfaces-section" id="surfaces">
      <div class="section-number">03 / THE PRODUCTS</div>
      <div class="section-heading reveal">
        <div><p class="eyebrow">One engine, many shared goals</p><h2>Built for the relationships<br>where clarity matters.</h2></div>
        <p>Each Ladder is a focused product powered by the same balanced accountability engine.</p>
      </div>
      <div class="surface-list">
        ${h.map(([e,a,t,r,s])=>`<article class="surface-row reveal"><span class="surface-number">${e}</span><h3>${a}</h3><p>${t}</p><p>${r}</p><span class="status status-${s.toLowerCase()}">${s}</span><span class="row-arrow">→</span></article>`).join("")}
      </div>
    </section>

    <section class="export-section">
      <div class="export-visual reveal">
        <div class="document document-back"></div>
        <div class="document document-front">
          <div class="doc-top"><span>PDRM / RECORD</span><b>47 ENTRIES</b></div>
          <h3>Shared activity summary</h3>
          <p>JUL 01 — JUL 07</p>
          <div class="doc-line long"></div><div class="doc-line"></div><div class="doc-line short"></div>
          <div class="doc-stamp">SELF-REPORTED<br>UNVERIFIED</div>
        </div>
        <span class="format-chip chip-email">EMAIL</span><span class="format-chip chip-link">LINK</span><span class="format-chip chip-csv">CSV</span>
      </div>
      <div class="export-copy reveal">
        <p class="eyebrow">Proof that leaves the app</p>
        <h2>Your record.<br>Your way out.</h2>
        <p>A record only creates clarity when it can travel. PDRM exports work in any inbox, browser, or spreadsheet—with honest metadata and a permanent self-report watermark.</p>
        <ul><li><span>01</span> Gaps and date ranges stay visible</li><li><span>02</span> Photos are selected one by one</li><li><span>03</span> Sensitive location metadata is removed</li></ul>
      </div>
    </section>

    <section class="security-section" id="security">
      <div class="security-glow"></div>
      <div class="section-number">04 / PERSONAL SAFETY</div>
      <div class="security-copy reveal">
        <p class="eyebrow">Protection without a spotlight</p>
        <h2>Safety features<br>that know when<br>to stay quiet.</h2>
        <p>For people whose records may be monitored or coerced, PDRM includes discreet protections introduced only after trust has been established.</p>
      </div>
      <div class="security-cards reveal">
        <article><span>01</span><div><h3>Duress protection</h3><p>A secondary credential opens a normal-looking session while silently preserving the context for later review.</p></div></article>
        <article><span>02</span><div><h3>Invisible mode</h3><p>Optional disguised access, protected launch, and quiet notifications help the app stay out of sight.</p></div></article>
        <p class="security-note">These tools cannot prevent coercion. They are designed to reduce its permanence.</p>
      </div>
    </section>

    <section class="faq-section">
      <div class="faq-title reveal"><p class="eyebrow">Straight answers</p><h2>Good questions<br>build trust.</h2></div>
      <div class="faq-list">
        ${u.map(([e,a],t)=>`<article class="faq-item reveal"><h3><button type="button" aria-expanded="false" aria-controls="faq-${t}"><span>${e}</span><i>+</i></button></h3><div class="faq-answer" id="faq-${t}"><p>${a}</p></div></article>`).join("")}
      </div>
    </section>

    <section class="final-cta">
      <div class="cta-aura"></div>
      <p class="eyebrow">A better record changes the relationship</p>
      <h2>Stop arguing about<br><span>what happened.</span></h2>
      <p>Start with shared facts, equal visibility, and consent that means the same thing for both people.</p>
      <a class="button button-dark" href="#surfaces">Explore PDRM products <span>→</span></a>
      <div class="cta-orbit" aria-hidden="true"><span>A</span><i></i><strong>TRUTH</strong><i></i><span>B</span></div>
    </section>
  </main>

  <footer>
    <a class="brand footer-brand" href="#top"><span class="brand-mark"><i></i><i></i></span><span>PDRM</span></a>
    <p>Power Dynamic<br>Relationship Management</p>
    <nav aria-label="Footer navigation"><a href="#model">How it works</a><a href="#principles">Principles</a><a href="#surfaces">Products</a><a href="#security">Safety</a></nav>
    <div class="footer-bottom"><span>© 2026 CoreTech</span><span>Equal visibility by design.</span></div>
  </footer>
`;const c=document.querySelector("#mode-panel");function p(e){const a=d[e];c.innerHTML=`
    <div class="mode-copy">
      <p class="eyebrow">${a.eyebrow}</p>
      <h3>${a.title}</h3>
      <p>${a.body}</p>
      <ul>${a.points.map(t=>`<li><span>✓</span>${t}</li>`).join("")}</ul>
    </div>
    <div class="mode-visual" aria-hidden="true">
      <div class="mode-grid"></div>
      <div class="mode-person mode-person-a"><span>A</span><small>${a.roleA}</small></div>
      <div class="mode-center"><i></i><strong>${a.center}</strong><small>IMMUTABLE</small></div>
      <div class="mode-person mode-person-b"><span>B</span><small>${a.roleB}</small></div>
      <div class="connection-line"></div>
    </div>`,c.dataset.mode=e}document.querySelectorAll("[data-mode]").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll("[data-mode]").forEach(a=>a.setAttribute("aria-selected","false")),e.setAttribute("aria-selected","true"),p(e.dataset.mode)})});p("bilateral");const o=document.querySelector(".menu-button"),l=document.querySelector(".primary-nav");o.addEventListener("click",()=>{const e=o.getAttribute("aria-expanded")==="true";o.setAttribute("aria-expanded",String(!e)),l.classList.toggle("is-open",!e)});l.addEventListener("click",()=>{o.setAttribute("aria-expanded","false"),l.classList.remove("is-open")});document.querySelectorAll(".faq-item button").forEach(e=>{e.addEventListener("click",()=>{const a=e.getAttribute("aria-expanded")==="true";e.setAttribute("aria-expanded",String(!a)),e.closest(".faq-item").classList.toggle("is-open",!a),e.querySelector("i").textContent=a?"+":"−"})});const m=document.querySelector("[data-header]");window.addEventListener("scroll",()=>m.classList.toggle("is-scrolled",window.scrollY>24),{passive:!0});const b=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(b)document.querySelectorAll(".reveal").forEach(e=>e.classList.add("is-visible"));else{const e=new IntersectionObserver(a=>{a.forEach(t=>{t.isIntersecting&&(t.target.classList.add("is-visible"),e.unobserve(t.target))})},{threshold:.12});document.querySelectorAll(".reveal").forEach(a=>e.observe(a))}
