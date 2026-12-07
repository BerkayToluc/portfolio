const EN = {
  skip:"Skip to content", nav_projects:"Projects", nav_exp:"Experience", nav_skills:"Skills", nav_contact:"Contact",
  role:"Full-Stack Developer · Istanbul",
  lede:"I build the whole line, from database to interface. With C# (ASP.NET Core), Python and React/Next.js I've shipped applications that run live for real clients.",
  cta_work:"See the projects", cta_mail:"Send an email",
  status:"Open to internships and part-time roles", photo_alt:"Portrait of Berkay Toluç", route_aria:"Education and career path",
  r1:"Okan University", r1s:"Information Systems and Technologies",
  r4:"Projects and internship", r4s:"Internship at Asis Elektronik ve Bilişim Sistemleri<br>4 projects since February 2026",
  r5:"Graduation", r5s:"Next stop: your team",
  h_projects:"Projects", projects_intro:"All four are end to end: design, database, API, interface and deployment.",
  l_live:"Open live site", l_demo:"Open demo", w1:"February – April 2026", w2:"October – November 2026", w3:"April – May 2026", w4:"Since September 2026", l_code:"Source code",
  p1_what:"A finance platform that tracks currencies, gold and crypto in real time and values a portfolio at current rates.",
  p1_a:"Users can calculate their portfolio value live against current rates. Data comes from Binance, Truncgil and CNBC, and a cache shared across server workers prevents data conflicts.",
  p1_b:"I wrote the backend and data collection with Python, Flask, BeautifulSoup and Requests. User sign-up and portfolio management run on Supabase (PostgreSQL). The interface uses HTML5, CSS3, Bootstrap and Chart.js, deployed on Render.",
  p2_what:"A bilingual (Turkish/English) website and booking system for a fictional car rental company, built as a learning project by a team of two.",
  p2_a:"I wrote the back end and my teammate wrote the front end. It covers availability search, conflict-checked reservations, promo codes, loyalty points, multiple currencies and corporate quote requests.",
  p2_b:"Built with NestJS, TypeScript, Prisma and PostgreSQL. I documented the REST APIs with Swagger and set up email and Google authentication. Tested with Jest, working through GitHub Actions CI and pull-request-based teamwork.",
  p3_title:"Psychologist website and admin panel",
  p3_what:"A corporate site for a clinical psychologist serving clients in the US, with online forms, clinical scales and an appointment module.",
  p3_a:"The booking module is time-zone aware. The TR/EN site is editable from an admin panel, and I built it end to end.",
  p3_b:"Used Next.js, TypeScript, Tailwind CSS, next-intl and Supabase (PostgreSQL, Auth). Integrated the Calendly API and deployed with Vercel CI/CD.",
  p4_what:"A multimodal journey planner for Istanbul that combines metro, tram, Marmaray, ferry, metrobus and bus in a single search.",
  p4_a:"My own RAPTOR-based routing engine runs over official timetable data. Options appear as colored strips proportional to their duration, and a live İETT bus-position layer works locally.",
  p4_b:"Backend with FastAPI, SQLAlchemy and PostgreSQL, plus the ETL pipeline that processes GTFS data. The interface uses Next.js, React and Google Maps, with TR/EN and light/dark themes. It has 497 backend tests and GitHub Actions CI.",
  h_exp:"Experience", exp_role:"Full-Stack Developer Intern", exp_date:"June 2026 – July 2026",
  exp_a:"In the Database Systems unit, I built the EÜTS Management Panel, which monitors public transit boardings and revenue, as a full-stack developer.",
  exp_b:"Wrote REST APIs with ASP.NET Core Web API, Dapper and MS SQL Server, and set up admin login with JWT.",
  exp_c:"Built a dashboard with React and Recharts, and a PDF/Excel reporting module with jsPDF and SheetJS.",
  h_skills:"Technical skills", s_lang:"Languages", s_db:"Databases",
  h_edu:"Education", edu_school:"Istanbul Okan University", edu_dept:"Information Systems and Technologies, 4th year", edu_meta:"2023 – 2027, GPA 3.24",
  h_cert:"Certificates", h_lang:"Language", lang_en:"English",
  end_kicker:"Next stop", end_h:"Let's work together.",
  end_text:"I'm looking for a volunteer internship, and I'm open to full-time work after graduation. Write to me and let's talk."
};

const TR = {};
document.querySelectorAll("[data-i18n]").forEach(el => TR[el.dataset.i18n] = el.innerHTML);
document.querySelectorAll("[data-i18n-alt]").forEach(el => TR["alt:"+el.dataset.i18nAlt] = el.alt);
document.querySelectorAll("[data-i18n-aria]").forEach(el => TR["aria:"+el.dataset.i18nAria] = el.getAttribute("aria-label"));

const btn = document.getElementById("lang");
function setLang(l){
  const d = l === "en" ? EN : TR;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (d[k] != null) el.innerHTML = d[k]; });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { const k = el.dataset.i18nAlt; el.alt = l==="en" ? EN[k] : TR["alt:"+k]; });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { const k = el.dataset.i18nAria; el.setAttribute("aria-label", l==="en" ? EN[k] : TR["aria:"+k]); });
  btn.textContent = l === "en" ? "TR" : "EN";
  try { localStorage.setItem("lang", l); } catch(e){}
}
btn.addEventListener("click", () => setLang(document.documentElement.lang === "en" ? "tr" : "en"));
let saved = null; try { saved = localStorage.getItem("lang"); } catch(e){}
if (saved === "en") setLang("en");
document.getElementById("yil").textContent = new Date().getFullYear();

// ambient background code: typed once when it scrolls into view
(() => {
  const SNIP = {
    cs:`[HttpGet("{id}")]
public async Task<IActionResult> Get(int id)
{
    var trip = await _db.QueryFirstAsync<Trip>(
        "SELECT * FROM Trips WHERE Id = @id",
        new { id });
    return Ok(trip);
}`,
    py:`@app.get("/rates")
async def rates():
    data = await fetch_all(
        ["binance", "truncgil", "cnbc"])
    cache.write(data)
    return {"ok": True, "n": len(data)}`,
    sql:`SELECT p.user_id,
       SUM(a.amount * r.rate) AS total
FROM portfolio p
JOIN assets a ON a.portfolio_id = p.id
JOIN rates  r ON r.symbol = a.symbol
GROUP BY p.user_id;`,
    ts:`export async function plan(from: Stop, to: Stop) {
  const graph = await loadGraph();
  const routes = raptor(graph, from, to);
  return routes.sort(byDuration).slice(0, 3);
}`
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, txt = SNIP[el.dataset.lang]; let i = 0;
    if (reduce) { el.textContent = txt; return; }
    (function tick(){ el.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(tick, 38 + Math.random()*55); })();
  }), { threshold: 0.2 });
  document.querySelectorAll(".bgc").forEach(p => io.observe(p));
})();

// theme toggle
document.getElementById("theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch(e){}
});

// pointer light in the hero (fine pointers only)
(() => {
  if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hero = document.querySelector(".hero"), route = document.querySelector(".route"), scene = document.querySelector(".scene");
  let raf = 0, ev = null;
  const apply = () => {
    raf = 0; const hr = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", (ev.clientX - hr.left) + "px");
    hero.style.setProperty("--my", (ev.clientY - hr.top) + "px");
    hero.style.setProperty("--ho", 1);
    const rr = route.getBoundingClientRect();
    route.style.setProperty("--rx", Math.max(0, Math.min(rr.width, ev.clientX - rr.left)) + "px");
    const sr = scene.getBoundingClientRect();
    const dx = (ev.clientX - (sr.left + sr.width/2)) / sr.width, dy = (ev.clientY - (sr.top + sr.height/2)) / sr.height;
    scene.style.setProperty("--dx", Math.max(-1, Math.min(1, dx)) * 16);
    scene.style.setProperty("--dy", Math.max(-1, Math.min(1, dy)) * 10);
  };
  hero.addEventListener("pointermove", e => { ev = e; if (!raf) raf = requestAnimationFrame(apply); });
  hero.addEventListener("pointerleave", () => { hero.style.setProperty("--ho", 0); scene.style.setProperty("--dx", 0); scene.style.setProperty("--dy", 0); });
})();
