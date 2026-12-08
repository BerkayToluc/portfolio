/* Experience: editor + isometric layers. Pure DOM, TR/EN via the "langchange" event. */
(() => {
  const root = document.getElementById("xp");
  if (!root) return;

  const COLORS = ["green", "blue", "green", "amber", "red"];
  const T = {
    tr: {
      role: "Full-Stack Geliştirici Stajyeri", k_role: "rol", k_period: "dönem",
      from: "Haziran 2026", to: "Temmuz 2026",
      hint: "// bir maddeye ya da soldaki katmana tıkla", cap0: "KATMANA TIKLA", aria: "Staj dosyaları",
      all: "React ve Recharts ile dashboard, jsPDF ve SheetJS ile PDF/Excel raporlama modülü geliştirdim.",
      f: [
        null,
        { layer: "VERİ", title: "Veritabanı Sistemleri", txt: "Veritabanı Sistemleri biriminde, toplu taşımaya biniş ve hasılat verilerini izleyen EÜTS Yönetim Paneli'ni full-stack olarak geliştirdim." },
        { layer: "API", title: "REST API & Güvenlik", txt: "ASP.NET Core Web API, Dapper ve MS SQL Server ile REST API'ler yazdım; JWT ile yönetici girişi kurdum." },
        { layer: "ARAYÜZ", title: "Dashboard", txt: "React ve Recharts ile dashboard geliştirdim." },
        { layer: "RAPOR", title: "Raporlama", txt: "jsPDF ve SheetJS ile PDF/Excel raporlama modülü geliştirdim." }
      ]
    },
    en: {
      role: "Full-Stack Developer Intern", k_role: "role", k_period: "period",
      from: "June 2026", to: "July 2026",
      hint: "// click an item or a layer on the left", cap0: "CLICK A LAYER", aria: "Internship files",
      all: "Built a dashboard with React and Recharts, and a PDF/Excel reporting module with jsPDF and SheetJS.",
      f: [
        null,
        { layer: "DATA", title: "Database Systems", txt: "In the Database Systems unit, I built the EÜTS Management Panel, which monitors public transit boardings and revenue, as a full-stack developer." },
        { layer: "API", title: "REST API & Security", txt: "Wrote REST APIs with ASP.NET Core Web API, Dapper and MS SQL Server, and set up admin login with JWT." },
        { layer: "UI", title: "Dashboard", txt: "Built a dashboard with React and Recharts." },
        { layer: "REPORTS", title: "Reporting", txt: "Built a PDF/Excel reporting module with jsPDF and SheetJS." }
      ]
    }
  };
  // Language-independent parts. The code lines are decorative.
  const F = [
    { name: "staj.md" },
    { name: "veri.sql", chips: ["MS SQL Server"], bars: [60, 85, 45, 70, 55],
      code: ['<span class="k">SELECT</span> hat, <span class="k">SUM</span>(binis) <span class="k">AS</span> toplam', '<span class="k">FROM</span> hasilat', '<span class="k">GROUP BY</span> hat;'] },
    { name: "EutsApi.cs", chips: ["ASP.NET Core", "Dapper", "JWT"], bars: [50, 80, 65, 90, 40],
      code: ['<span class="a">[HttpGet(</span><span class="s">"hatlar"</span><span class="a">)]</span>', '<span class="k">public async</span> Task&lt;IActionResult&gt; Get()', '  =&gt; Ok(<span class="k">await</span> repo.HatlarAsync());'] },
    { name: "Dashboard.jsx", chips: ["React", "Recharts"], bars: [72, 48, 82, 60, 35],
      code: ['<span class="k">export default function</span> Dashboard() {', '  <span class="k">return</span> &lt;<span class="a">BarChart</span> data={veri} /&gt;;', '}'] },
    { name: "rapor.js", chips: ["jsPDF", "SheetJS"], bars: [55, 75, 42, 88, 62],
      code: ['<span class="k">const</span> pdf = <span class="k">new</span> <span class="a">jsPDF</span>();', 'pdf.text(<span class="s">"Hasılat raporu"</span>, 14, 20);', 'pdf.save(<span class="s">"rapor.pdf"</span>);'] }
  ];
  const ALL_CHIPS = ["React", "Recharts", "jsPDF", "SheetJS"];

  let cur = 0;
  const lang = () => (document.documentElement.lang === "en" ? "en" : "tr");
  const chips = a => `<span class="xchips">${a.map(c => `<span>${c}</span>`).join("")}</span>`;

  function build() {
    const t = T[lang()];
    root.innerHTML = `
      <div class="xwrap">
        <div class="xscene" aria-hidden="true"><div class="xstack">${F.slice(1).map((f, n) => `
          <button class="xlay x${n + 1}" data-i="${n + 1}" tabindex="-1"><span class="xtb"><i></i><i></i><b>${f.name}</b></span>
            <span class="xno"><b>0${n + 1}</b>${t.f[n + 1].layer}</span>
            <span class="xln">${f.bars.map(w => `<s style="width:${w}%"></s>`).join("")}</span></button>`).join("")}
          </div><div class="xcap" id="xcap"></div></div>
        <div class="xed" id="xed">
          <div class="xtabs" role="tablist" aria-label="${t.aria}">${F.map((f, i) => `
            <button class="xtab x${i}" role="tab" id="xt${i}" aria-controls="xpane" data-i="${i}"><i></i>${f.name}</button>`).join("")}</div>
          <div class="xbody">
            <div class="xtree" aria-hidden="true"><b>▾ asis-elektronik</b>${F.map((f, i) => `<button class="x${i}" data-i="${i}" tabindex="-1"><i></i>${f.name}</button>`).join("")}</div>
            <div class="xpane" id="xpane" role="tabpanel"></div>
          </div>
          <div class="xst"><span>● main</span><span>UTF-8</span><em id="xpos"></em></div>
        </div>
      </div>`;
    paint(false);
  }

  function paint(animate) {
    const t = T[lang()], f = F[cur], tx = t.f[cur];
    root.style.setProperty("--xc", `var(--x-${COLORS[cur]})`);
    cur ? root.setAttribute("data-sel", cur) : root.removeAttribute("data-sel");
    root.querySelectorAll(".xtab").forEach(b => { const on = +b.dataset.i === cur; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    root.querySelectorAll(".xtree button").forEach(b => b.classList.toggle("on", +b.dataset.i === cur));
    root.querySelectorAll(".xlay").forEach(b => {
      const i = +b.dataset.i;
      b.classList.toggle("on", i === cur);
      b.style.setProperty("--dz", cur && i > cur ? "58px" : "0px");
    });
    const pane = root.querySelector("#xpane");
    pane.setAttribute("aria-labelledby", "xt" + cur);
    pane.classList.remove("anim"); if (animate) { void pane.offsetWidth; pane.classList.add("anim"); }
    root.querySelector("#xcap").textContent = cur ? `${tx.layer} · ${f.name.toUpperCase()}` : t.cap0;
    root.querySelector("#xpos").textContent = cur ? "Ln 3, Col 1" : "Ln 5, Col 1";
    if (!cur) {
      const items = [[1, t.f[1].txt, F[1].chips], [2, t.f[2].txt, F[2].chips], [3, t.all, ALL_CHIPS]];
      pane.innerHTML =
        `<div class="xr"><i>1</i><div><span class="cm">#</span> <span class="xh1">Asis Elektronik ve Bilişim Sistemleri</span></div></div>
         <div class="xr"><i>2</i><div><span class="k">${t.k_role}</span><span class="cm">:</span> <span class="s">"${t.role}"</span></div></div>
         <div class="xr"><i>3</i><div><span class="k">${t.k_period}</span><span class="cm">:</span> <span class="a">${t.from}</span> <span class="cm">→</span> <span class="a">${t.to}</span></div></div>
         <div class="xr"><i>4</i><div></div></div>` +
        items.map(([id, txt, ch], n) => `<div class="xr"><i>${5 + n}</i><button class="xitem x${id}" data-i="${id}"><span class="plus">+</span><span class="xtxt">${txt}</span>${chips(ch)}</button></div>`).join("") +
        `<div class="xhint">${t.hint}</div>`;
    } else {
      pane.innerHTML =
        `<div class="xr"><i>1</i><div><span class="cm">/// ${tx.title}</span></div></div><div class="xr"><i>2</i><div></div></div>
         <div class="xr"><i>3</i><div class="xdoc x${cur}"><span class="xtxt">${tx.txt}</span>${chips(f.chips)}</div></div><div class="xr"><i>4</i><div></div></div>` +
        f.code.map((l, n) => `<div class="xr"><i>${5 + n}</i><div>${l}</div></div>`).join("");
    }
  }

  function go(i, focusTab) {
    cur = +i; paint(true);
    if (focusTab) root.querySelector(`.xtab[data-i="${cur}"]`).focus();
  }

  root.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) go(b.dataset.i); });
  root.addEventListener("keydown", e => {
    if (!e.target.matches(".xtab")) return;
    const k = e.key, n = F.length;
    if (k === "ArrowRight" || k === "ArrowLeft") { e.preventDefault(); go((cur + (k === "ArrowRight" ? 1 : n - 1)) % n, true); }
    else if (k === "Home") { e.preventDefault(); go(0, true); }
    else if (k === "End") { e.preventDefault(); go(n - 1, true); }
  });
  document.addEventListener("langchange", build);
  build();
})();
