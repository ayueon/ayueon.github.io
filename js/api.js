const TTL = 10 * 60 * 1000;
export async function gh(path) {
  const key = "aq:" + path, now = Date.now();
  let cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(key)); } catch {}
  if (cached && now - cached.t < TTL) return { data: cached.d, stale: false };
  try {
    const r = await fetch("https://api.github.com/" + path, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) throw new Error(r.status === 403 || r.status === 429 ? "GitHub API rate limit reached" : "GitHub API error " + r.status);
    const d = await r.json();
    try { sessionStorage.setItem(key, JSON.stringify({ t: now, d })); } catch {}
    return { data: d, stale: false };
  } catch (e) {
    if (cached) return { data: cached.d, stale: true };
    throw e;
  }
}
