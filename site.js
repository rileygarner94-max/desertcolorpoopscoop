{
  /* Shared header and footer for every page */
  const PHONE = "435-236-3773", TEL = "tel:+14352363773", EMAIL = "warren@desertcolorpoopscoop.com";
  const LOGO = `<svg viewBox="20 20 210 210" aria-hidden="true"><defs><clipPath id="lc"><circle cx="125" cy="125" r="100"/></clipPath><linearGradient id="ls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b26b"/><stop offset="1" stop-color="#f9dcae"/></linearGradient></defs><g clip-path="url(#lc)"><rect x="20" y="20" width="210" height="210" fill="url(#ls)"/><circle cx="125" cy="118" r="38" fill="#fbe7a1"/><path d="M20 150 L60 120 L80 132 L110 104 L150 140 L180 116 L230 150 V230 H20Z" fill="#c65d3b"/><path d="M20 175 L70 160 L130 172 L190 158 L230 168 V230 H20Z" fill="#9e3f27"/><rect x="20" y="196" width="210" height="40" fill="#7c8c6a"/></g><circle cx="125" cy="125" r="100" fill="none" stroke="#fff" stroke-width="10"/><g fill="#2e1f1a" transform="translate(125 194) scale(1.5)"><ellipse rx="17" ry="13"/><circle cx="-18" cy="-18" r="6"/><circle cx="-6" cy="-25" r="6"/><circle cx="7" cy="-25" r="6"/><circle cx="19" cy="-18" r="6"/></g></svg>`;
  const pages = [["index.html","Home"],["services.html","Services & Pricing"],["schedule.html","Book a Visit"],["about.html","About Me"],["faq.html","FAQ"],["contact.html","Contact"]];
  const here = (location.pathname.split("/").pop() || "index.html");

  const head = document.getElementById("site-header");
  if (head) head.outerHTML = `
  <header class="top"><div class="wrap">
    <a class="brand" href="index.html">${LOGO}<span><strong>Desert Color Poop Scoop</strong><small>St. George, Utah</small></span></a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <nav class="menu" aria-label="Main">${pages.map(([h,t]) => `<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join("")}</nav>
    <a class="btn p call" href="${TEL}">Call or text ${PHONE}</a>
  </div></header>`;

  const foot = document.getElementById("site-footer");
  if (foot) foot.outerHTML = `
  <footer class="foot"><div class="wrap">
    <div class="cols">
      <div><a class="brand" href="index.html" style="padding:0">${LOGO}<span><strong style="color:#fff">Desert Color Poop Scoop</strong><small>Weekly dog poop pickup</small></span></a>
        <p class="motto">Keeping Desert Color Clean One Scoop At A Time</p></div>
      <div><h4>Pages</h4>${pages.map(([h,t]) => `<a href="${h}">${t}</a>`).join("")}</div>
      <div><h4>Get in touch</h4><a href="${TEL}">Call or text ${PHONE}</a><a href="mailto:${EMAIL}" style="overflow-wrap:anywhere">${EMAIL}</a>
        <p style="margin-top:12px">Saturday 9 am – 5 pm<br>Mon, Wed, Fri 3 – 7 pm</p></div>
    </div>
    <div class="legal">© 2026 Desert Color Poop Scoop · Serving the Desert Color neighborhood, St. George, UT · <a href="privacy.html" style="display:inline">Privacy</a> · <a href="terms.html" style="display:inline">Terms</a></div>
  </div></footer>`;

  const b = document.querySelector(".burger"), m = document.querySelector(".menu");
  if (b && m) b.addEventListener("click", () => { const o = m.classList.toggle("open"); b.setAttribute("aria-expanded", o); });

  /* Analytics: privacy-friendly, no cookies. Paste your GoatCounter code (the part before .goatcounter.com) to turn it on. */
  const GOATCOUNTER = "desertcolorpoopscoop";
  if (GOATCOUNTER && location.hostname.endsWith("desertcolorpoopscoop.com")) {
    const s = document.createElement("script");
    s.async = true; s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${GOATCOUNTER}.goatcounter.com/count`;
    document.head.appendChild(s);
  }
}
