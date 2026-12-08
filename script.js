const EN = {
  skip:"Skip to content", nav_projects:"Projects", nav_exp:"Experience", nav_skills:"Skills", nav_contact:"Contact",
  role:"Full-Stack Developer · Istanbul",
  lede:"Fourth-year student of Information Systems and Technologies at Istanbul Okan University, and a Full-Stack Developer. I build end-to-end web applications with C# (ASP.NET Core), Python, Node.js and React/Next.js. I write REST APIs with ASP.NET Core, FastAPI and NestJS (Node.js), and design databases on MS SQL Server and PostgreSQL.<span class=\"lede-2\">I have worked with real clients. I took part in teamwork in a two-person team, working with pull requests and code review. I use AI-assisted development tools effectively.</span>",
  cta_work:"See the projects", cta_mail:"Send an email",
  status:"Open to internships and part-time roles", photo_alt:"Portrait of Berkay TOLUÇ", route_aria:"Education and career path",
  r1:"Okan University", r1s:"Information Systems and Technologies",
  r4:"Projects and internship", r4s:"Internship at Asis Elektronik ve Bilişim Sistemleri<br>5 projects since February 2026",
  r5:"Graduation", r5s:"Next stop: your team",
  h_projects:"Projects", projects_intro:"All are end to end: design, database, API and interface. Hover for a summary, click for details.",
  l_live:"Open live site", l_demo:"Open demo", w1:"February – April 2026", w2:"October – November 2026", w3:"April – May 2026", w4:"September – December 2026", l_code:"Source code",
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
  h_exp:"Experience",
  h_skills:"Technical skills",
  h_edu:"Education &amp; certificates", ed_sub:"My degree, my certificates and my language level.",
  ed_lbl:"EDUCATION · 4TH YEAR", ed_uni:"Istanbul Okan University", ed_dept:"Information Systems and Technologies",
  ed_yr:"YR", ed_gpa:"GPA", ed_cert:"CERTIFICATES", ed_lang:"ENGLISH",
  end_kicker:"Next stop", end_h:"Let's work together.",
  end_btn:"Send email", bk_brand:"BERKAY CARD", bk_st:"Open to internship offers", bk_title:"TITLE", bk_qr:"My LinkedIn", bk_open:"OPEN TO", bk_back:"BACK", bk_edu:"SCHOOL", bk_eduv:"Istanbul Okan University · 4th year", bk_a1:"Volunteer internship · Co-op program", bk_a1t:"now",
  bk_a2:"Full-time · after graduation", bk_tech:"WORKS WITH", bk_lang:"LANGUAGES", bk_langv:"Turkish · English (A2)", bk_loc:"LOCATION",
  bk_sign:"You can reach me here.", bk_hint:"Flip the card",
  end_text:"I'm looking for a volunteer internship, and I'm open to full-time work after graduation. Please feel free to get in touch; I'll be glad to reply."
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
  document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  try { localStorage.setItem("lang", l); } catch(e){}
}
btn.addEventListener("click", () => setLang(document.documentElement.lang === "en" ? "tr" : "en"));
let saved = null; try { saved = localStorage.getItem("lang"); } catch(e){}
if (saved === "en") setLang("en");
document.getElementById("yil").textContent = new Date().getFullYear();

// theme toggle
document.getElementById("theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch(e){}
});

// pointer light: follows the cursor on every page (fine pointers only)
(() => {
  if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement, glow = document.querySelector(".glow"),
        hero = document.querySelector(".hero"), route = document.querySelector(".route"), scene = document.querySelector(".scene");
  const heroParts = hero && route && scene;
  let raf = 0, ev = null;
  const apply = () => {
    raf = 0;
    glow.style.setProperty("--gx", ev.clientX + "px");
    glow.style.setProperty("--gy", ev.clientY + "px");
    glow.style.setProperty("--go", 1);
    if (!heroParts) return;
    const hr = hero.getBoundingClientRect();
    const inHero = ev.clientY > hr.top - 60 && ev.clientY < hr.bottom + 60;
    route.style.setProperty("--ho", inHero ? 1 : 0);
    if (inHero) {
      const rr = route.getBoundingClientRect();
      route.style.setProperty("--rx", Math.max(0, Math.min(rr.width, ev.clientX - rr.left)) + "px");
      const sr = scene.getBoundingClientRect();
      const dx = (ev.clientX - (sr.left + sr.width/2)) / sr.width, dy = (ev.clientY - (sr.top + sr.height/2)) / sr.height;
      scene.style.setProperty("--dx", Math.max(-1, Math.min(1, dx)) * 16);
      scene.style.setProperty("--dy", Math.max(-1, Math.min(1, dy)) * 10);
    }
  };
  addEventListener("pointermove", e => { ev = e; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
  root.addEventListener("pointerleave", () => glow.style.setProperty("--go", 0));
})();

// ---- code that never stops: typed blocks + falling streams ----
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const KW = new Set("async await const let var return if else for while new class public private static void int string using import from export function def lambda None True False throw try catch null this SELECT FROM WHERE JOIN ON AS GROUP BY ORDER LIMIT INSERT INTO VALUES UPDATE SET AND OR NOT with in is".split(" "));
function hl(src){
  return src.replace(/("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\/\/.*|#.*|--.*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_@][\w]*)(\()?|([<>&])/g,
    (m,str,com,num,id,par,ang) => {
      if (str) return `<i class="t-s">${esc(str)}</i>`;
      if (com) return `<i class="t-c">${esc(com)}</i>`;
      if (num) return `<i class="t-n">${num}</i>`;
      if (ang) return esc(ang);
      if (KW.has(id)) return `<i class="t-k">${id}</i>${par||""}`;
      if (par) return `<i class="t-f">${id}</i>(`;
      return id;
    });
}
const POOL = {
  cs: [
`[HttpGet("{id}")]
public async Task<Trip> Get(int id) =>
    await _db.QueryFirstAsync<Trip>(sql, new { id });`,
`var token = _jwt.Create(user.Id, role);
return Ok(new { token, expires = 3600 });`,
`public record Revenue(DateOnly Day, decimal Total);
var rows = await _db.QueryAsync<Revenue>(sql);`],
  py: [
`@app.get("/rates")
async def rates():
    data = await fetch_all(["binance", "cnbc"])
    return {"ok": True, "n": len(data)}`,
`def portfolio_value(assets, rates):
    return sum(a.amount * rates[a.symbol]
               for a in assets)`,
`for stop in route.stops:
    eta = predict(stop, speed_kmh=32)
    print(stop.name, eta)`],
  sql: [
`SELECT user_id, SUM(amount * rate) AS total
FROM portfolio p
JOIN rates r ON r.symbol = p.symbol
GROUP BY user_id;`,
`SELECT TOP 10 stop_id, COUNT(*) AS boardings
FROM trips
ORDER BY boardings DESC;`,
`CREATE INDEX ix_booking_car_dates
  ON bookings (car_id, start_date, end_date);`],
  ts: [
`export async function plan(from: Stop, to: Stop) {
  const routes = raptor(await loadGraph(), from, to);
  return routes.sort(byDuration).slice(0, 3);
}`,
`const { data } = await supabase
  .from("appointments")
  .select("*").eq("status", "open");`,
`app.use(helmet());
await app.listen(process.env.PORT ?? 3000);`]
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1) typed blocks beside section headings: type, hold, erase, type something new
document.querySelectorAll(".bgc").forEach(async el => {
  const pool = POOL[el.dataset.pool]; let n = Math.floor(Math.random()*pool.length), visible = false;
  if (reduceMotion) { el.innerHTML = hl(pool[0]); return; }
  new IntersectionObserver(es => visible = es[0].isIntersecting, { threshold: 0.1 }).observe(el);
  while (true) {
    const txt = pool[n++ % pool.length];
    for (let i = 1; i <= txt.length; i++) {
      while (!visible) await sleep(300);
      el.innerHTML = hl(txt.slice(0, i)); await sleep(28 + Math.random()*50);
    }
    await sleep(3800);
    const lines = txt.split("\n");
    for (let k = lines.length - 1; k >= 0; k--) { el.innerHTML = hl(lines.slice(0, k).join("\n")); await sleep(160); }
    await sleep(700);
  }
});

// 2) endless streams in the left and right gutters
document.querySelectorAll(".rain-in").forEach(el => {
  const all = Object.values(POOL).flat();
  const order = all.map((s, i) => [Math.sin(i * 12.9898 + Number(el.dataset.seed) * 78.233), s]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const html = hl(order.join("\n\n") + "\n\n");
  el.innerHTML = html + html;
});
