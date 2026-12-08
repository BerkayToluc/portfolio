// Renders the project list (home page) and the project detail page from projects-data.js
(() => {
  const P = window.PROJECTS || [];
  const lang = () => document.documentElement.lang === "en" ? "en" : "tr";
  const T = o => (o && (o[lang()] || o.tr)) || "";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const UI = {
    tr: { live: "Canlı siteyi aç", demo: "Demoyu aç", code: "Kaynak kod", back: "Projeler", next: "Sonraki proje", prev: "Önceki proje",
          what: "Proje", role: "Rolüm", shots: "Ekran görüntüleri", close: "Kapat", open: "Büyüt", chips: "Teknolojiler" },
    en: { live: "Open live site", demo: "Open demo", code: "Source code", back: "Projects", next: "Next project", prev: "Previous project",
          what: "Project", role: "My role", shots: "Screenshots", close: "Close", open: "Enlarge", chips: "Technologies" }
  };
  const U = k => UI[lang()][k];
  const GH = '<svg class="lk-ic" viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  const color = p => `--c:var(--${p.color})`;
  const links = p => (p.live ? `<a class="lk live" href="${esc(p.live)}" target="_blank" rel="noopener"><span class="lk-chip"><img class="lk-ic" src="${esc(p.logo)}" alt="" width="20" height="20"></span><span>${U("live")}</span></a>` : "") +
                     `<a class="lk code" href="${esc(p.repo)}" target="_blank" rel="noopener"><span class="lk-chip">${GH}</span><span>${U("code")}</span></a>`;
  const chips = (p, n) => `<ul class="chips" aria-label="${U("chips")}">${p.chips.slice(0, n || 99).map(c => `<li>${esc(c)}</li>`).join("")}</ul>`;

  // ---- home: bento of project tiles, summary panel on hover ----
  const CODE = {
    mbt: ["SELECT symbol, SUM(amount)", "FROM portfolio", "JOIN rates USING (symbol)", "GROUP BY symbol;", "", "# 8 saniyede bir yenilenir", "def refresh():", "    cache.write(fetch())"],
    novera: ["@Controller('rentals')", "export class RentalsController {", "  @Post() create(@Body() dto) {", "    return this.svc.reserve(dto)", "  }", "}"],
    psikolog: ["export default function Page() {", "  const t = useTranslations()", "  return <Calendly url={url} />", "}"],
    euts: ["[HttpGet(\"{id}\")]", "public IActionResult Get(int id)", "  => Ok(_db.Query(sql));"],
    transit: ["def raptor(origin, dest, t0):", "    for k in range(MAX_ROUNDS):", "        improve(marked_stops)", "        transfers(marked_stops)", "    return best_journeys"]
  };
  const TOK = /(#.*$)|("[^"]*"|'[^']*')|(@\w+|\[Http\w+)|\b(SELECT|FROM|JOIN|USING|GROUP BY|def|return|for|in|export|class|default|function|const|public|int|new)\b/g;
  const hl = line => {
    let out = "", last = 0, m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(line))) {
      out += esc(line.slice(last, m.index));
      out += '<span class="' + (m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : "k") + '">' + esc(m[0]) + "</span>";
      last = m.index + m[0].length;
    }
    return out + esc(line.slice(last));
  };
  function renderList() {
    const box = document.getElementById("plist");
    if (!box) return;
    box.innerHTML = '<div class="pgrid">' + P.map((p, i) => `
      <article class="pt${i === 0 ? " tall" : ""}" data-c="${p.color}" style="${color(p)}">
        <a class="ptile" href="project.html?p=${p.id}"><pre class="pcode" aria-hidden="true">${(CODE[p.id] || []).map(hl).join("\n")}</pre><span class="pbig" aria-hidden="true">${p.letter}</span><span class="pname">${esc(p.name)}</span></a>
        <div class="pfly"><p class="pfly-t">${esc(T(p.tagline))}</p>${chips(p, 4)}<p class="links">${links(p)}</p></div>
      </article>`).join("") + '</div>';
  }

  // ---- detail page ----
  function renderDetail() {
    const root = document.getElementById("pd-root");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("p");
    const i = P.findIndex(x => x.id === id);
    if (i < 0) { location.replace("index.html#projeler"); return; }
    const p = P[i], prev = P[(i + P.length - 1) % P.length], next = P[(i + 1) % P.length];
    document.title = p.name + " — Muhammed Berkay TOLUÇ";
    const shots = p.images && p.images.length ? `
      <section class="pd-sec"><h2>${U("shots")}</h2>
        <div class="shots">${p.images.map((im, k) => `<figure><button type="button" class="shot" data-k="${k}" aria-label="${U("open")}"><img src="${esc(im.src)}" alt="${esc(T(im.alt))}" loading="lazy"></button>${im.cap ? `<figcaption>${esc(T(im.cap))}</figcaption>` : ""}</figure>`).join("")}</div>
      </section>` : "";
    root.innerHTML = `
      <a class="back" href="index.html#projeler"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${U("back")}</a>
      <header class="pd-head" data-c="${p.color}" style="${color(p)}">
        <div class="badge" aria-hidden="true">${p.letter}</div>
        <div>
          <h1>${esc(p.name)}</h1>
          <p class="pd-meta"><span>${esc(T(p.dates))}</span><span>${esc(T(p.role))}</span></p>
          <p class="links">${links(p)}</p>
        </div>
      </header>
      <div class="pd-body" style="${color(p)}">
        <p class="pd-sum">${esc(T(p.summary))}</p>
        ${shots}
        ${p.sections.map(s => `<section class="pd-sec"><h2>${esc(T(s.h))}</h2><ul>${s.items.map(it => `<li>${esc(T(it))}</li>`).join("")}</ul></section>`).join("")}
        <section class="pd-sec"><h2>${U("chips")}</h2>${chips(p)}</section>
      </div>
      <nav class="pd-next" aria-label="${U("next")}">
        <a href="project.html?p=${prev.id}" style="${color(prev)}"><small>${U("prev")}</small><b>${esc(prev.name)}</b></a>
        <a href="project.html?p=${next.id}" style="${color(next)}"><small>${U("next")}</small><b>${esc(next.name)}</b></a>
      </nav>
      <dialog class="lb" id="lb"><img alt=""><button type="button" class="lb-x" aria-label="${U("close")}">×</button></dialog>`;
    const lb = document.getElementById("lb");
    root.querySelectorAll(".shot").forEach(b => b.addEventListener("click", () => {
      const im = p.images[b.dataset.k]; lb.querySelector("img").src = im.src; lb.querySelector("img").alt = T(im.alt); lb.showModal();
    }));
    lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-x")) lb.close(); });
  }

  const render = () => { renderList(); renderDetail(); };
  document.addEventListener("langchange", render);
  render();
})();
