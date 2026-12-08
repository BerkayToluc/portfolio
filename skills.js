/* Skills: a circuit board. Four chips (skill groups) wired to Education, Certificates and Language. */
(() => {
  const root = document.getElementById("sk");
  if (!root) return;

  const CHIPS = [
    { c: "d", tr: "Diller", en: "Languages", items: ["C#", "Python", "TypeScript", "JavaScript", "Java", "SQL"] },
    { c: "b", tr: "Backend", en: "Backend", items: ["ASP.NET Core", "Node.js", "NestJS", "FastAPI", "Flask", "REST API", "JWT", "Dapper"] },
    { c: "f", tr: "Frontend", en: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
    { c: "v", tr: "Veritabanı", en: "Databases", items: ["MS SQL Server", "PostgreSQL", "Supabase", "Prisma"] }
  ];
  const CERTS = [["Clean Code Techniques", "GDSC, 2025"], ["Essentials of Web Programming", "GDSC, 2024"], ["AI and Machine Learning", "GDSC, 2024"]];
  const T = {
    tr: { pin: "PIN", edu: "EĞİTİM", cert: "SERTİFİKALAR", lang: "İNGİLİZCE", school: "İstanbul Okan Üniversitesi",
      dept: "Bilişim Sistemleri ve Teknolojileri, 4. sınıf", gpa: "GANO", aria: "Teknik yetkinlikler, eğitim, sertifikalar ve dil" },
    en: { pin: "PIN", edu: "EDUCATION", cert: "CERTIFICATES", lang: "ENGLISH", school: "Istanbul Okan University",
      dept: "Information Systems and Technologies, 4th year", gpa: "GPA", aria: "Technical skills, education, certificates and language" }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "tr");

  function build() {
    const t = T[lang()], L = lang();
    root.setAttribute("aria-label", t.aria);
    root.innerHTML = `
      <svg class="skw" aria-hidden="true"></svg>
      <div class="sk-ics">${CHIPS.map((ch, i) => `
        <div class="sk-ic sk-${ch.c}" data-k="ic">
          <span class="sk-nt"></span><span class="sk-ref">U${i + 1} · ${String(ch.items.length).padStart(2, "0")} ${t.pin}</span>
          <h3>${ch[L]}</h3>
          <ul>${ch.items.map((s, j) => `<li><span>${String(j + 1).padStart(2, "0")}</span>${s}</li>`).join("")}</ul>
          <i class="sk-bar"></i>
        </div>`).join("")}
      </div>
      <div class="sk-low">
        <div class="sk-part" data-k="p"><span class="sk-ref2">U5 · ${t.edu}</span>
          <p class="sk-uni">${t.school}</p><p class="sk-dept">${t.dept}</p>
          <div class="sk-yrs" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="cur"></i></div>
          <div class="sk-yl" aria-hidden="true"><span>2023</span><span>2027</span></div>
          <span class="sk-gpa">${t.gpa} <b>3.24</b></span>
        </div>
        <div class="sk-part" data-k="p"><span class="sk-ref2">J1 · ${t.cert}</span>
          <ul class="sk-certs">${CERTS.map(c => `<li>${c[0]}<em>${c[1]}</em></li>`).join("")}</ul>
        </div>
        <div class="sk-part sk-lang" data-k="p"><span class="sk-ref2">Y1 · ${t.lang}</span>
          <b>A2</b>
          <div class="sk-cefr" aria-hidden="true">${["A1", "A2", "B1", "B2", "C1", "C2"].map(l => `<span class="${l === "A2" ? "on" : ""}">${l}</span>`).join("")}</div>
        </div>
      </div>`;
    route();
  }

  /* Draw the wires from the real element positions, so they never drift. */
  function route() {
    const svg = root.querySelector(".skw");
    if (!svg) return;
    const br = root.getBoundingClientRect();
    if (innerWidth <= 900 || !br.width) { svg.innerHTML = ""; return; }
    svg.setAttribute("viewBox", `0 0 ${br.width} ${br.height}`);
    const R = e => { const q = e.getBoundingClientRect(); return { t: q.top - br.top, b: q.bottom - br.top, cx: (q.left + q.right) / 2 - br.left }; };
    const ics = [...root.querySelectorAll('[data-k="ic"]')].map(R), ps = [...root.querySelectorAll('[data-k="p"]')].map(R);
    const busY = Math.max(...ics.map(c => c.b)) + 28;
    const seen = []; let d = "", dots = "", arr = "";
    const dot = (x, y) => { if (seen.some(q => Math.abs(q[0] - x) < 14)) return; seen.push([x, y]); dots += `<circle cx="${x}" cy="${y}" r="5"/>`; };
    ics.forEach(c => { d += `M${c.cx} ${c.b}V${busY}`; dot(c.cx, busY); });
    const xs = [...ics.map(c => c.cx), ...ps.map(p => p.cx)];
    d += `M${Math.min(...xs)} ${busY}H${Math.max(...xs)}`;
    ps.forEach(p => { d += `M${p.cx} ${busY}V${p.t}`; dot(p.cx, busY); arr += `<path d="M${p.cx - 7} ${p.t - 9}L${p.cx + 7} ${p.t - 9}L${p.cx} ${p.t}Z"/>`; });
    svg.innerHTML = `<path class="skw-l" d="${d}"/><g class="skw-d">${dots}</g><g class="skw-a">${arr}</g>`;
  }

  let raf = 0;
  const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(route); };
  addEventListener("resize", later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  if ("ResizeObserver" in window) new ResizeObserver(later).observe(root);
  document.addEventListener("langchange", build);
  build();
})();
