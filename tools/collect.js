// Run in a real browser on https://cwds.ca.gov/faqs (Playwright's browser_evaluate, with a file name).
// The state's site serves pages only to browsers. Read it at this pace and do not work around any block.
//
// listing()         -> save as work/listing.json
// faqs(1, 47)       -> save as work/faq1.json
// faqs(48, 110)     -> save as work/faq2.json (stops by itself at the last page)

const wait = ms => new Promise(r => setTimeout(r, ms));
const page = async p => { const r = await fetch(p); if (!r.ok) throw new Error(p + " " + r.status); return new DOMParser().parseFromString(await r.text(), "text/html"); };

async function listing() {
  const base = "/IP-Quick-Access-CWS-CARES-V1", out = [];
  const pages = { quick: base + "-Quick-Guides-and-Reference-Materials", interim: base + "-Interim-Guidance-Desk-Guides",
    supplemental: base + "-Supplemental-Training", videos: base + "-Training-Videos", parking: base + "-Parking-Lot-Responses" };
  for (const [kind, p] of Object.entries(pages)) {
    for (const a of (await page(p)).querySelectorAll("main a[href]")) {
      let u;
      try { const x = new URL(a.getAttribute("href"), location.origin); u = x.hostname.includes("officeapps") ? x.searchParams.get("src") : x.href; } catch { continue; }
      if (!/amazonaws/.test(u)) continue;
      const crumbs = [];
      for (let e = a.parentElement; e && e.tagName !== "MAIN"; e = e.parentElement) if (e.tagName === "DETAILS") { const s = e.querySelector(":scope > summary"); if (s) crumbs.unshift(s.textContent.trim()); }
      out.push({ kind, crumbs, title: a.textContent.trim(), url: u });
    }
    await wait(800);
  }
  return out;
}

async function faqs(from, to) {
  const out = [];
  for (let n = from; n <= to; n++) {
    const posts = (await page("/faqs?page=" + n)).querySelectorAll(".post_wrapper");
    if (!posts.length) break;
    for (const p of posts) {
      const a = p.querySelector("h3 a"), b = p.querySelector(".faq-body");
      if (a && b) out.push({ page: n, url: new URL(a.getAttribute("href"), location.origin).href, q: a.textContent.trim(),
        date: (p.querySelector(".entry-meta") || { textContent: "" }).textContent.trim(), html: b.innerHTML.trim(), cats: [...p.querySelectorAll(".category a")].map(x => x.textContent.trim()) });
    }
    await wait(400);
  }
  return out;
}
