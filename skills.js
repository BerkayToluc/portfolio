/* Skills: a circuit board. Four chips, one per skill group. */
(() => {
  const root = document.getElementById("sk");
  if (!root) return;

  const CHIPS = [
    { c: "d", tr: "Diller", en: "Languages", items: ["C#", "Python", "TypeScript", "JavaScript", "Java", "SQL"] },
    { c: "b", tr: "Backend", en: "Backend", items: ["ASP.NET Core", "Node.js", "NestJS", "FastAPI", "Flask", "REST API", "JWT", "Dapper"] },
    { c: "f", tr: "Frontend", en: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
    { c: "v", tr: "Veritabanı", en: "Databases", items: ["MS SQL Server", "PostgreSQL", "Supabase", "Prisma"] }
  ];
  const ARIA = { tr: "Teknik yetkinlikler", en: "Technical skills" };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "tr");

  function build() {
    const L = lang();
    root.setAttribute("aria-label", ARIA[L]);
    root.innerHTML = `
      <div class="sk-ics">${CHIPS.map((ch, i) => `
        <div class="sk-ic sk-${ch.c}">
          <span class="sk-nt"></span><span class="sk-ref">U${i + 1} · ${String(ch.items.length).padStart(2, "0")} PIN</span>
          <h3>${ch[L]}</h3>
          <ul>${ch.items.map((s, j) => `<li><span>${String(j + 1).padStart(2, "0")}</span>${s}</li>`).join("")}</ul>
          <i class="sk-bar"></i>
        </div>`).join("")}
      </div>`;
  }

  document.addEventListener("langchange", build);
  build();
})();
