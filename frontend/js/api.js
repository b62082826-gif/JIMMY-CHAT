export async function checkHealth(baseUrl) {
  if (!baseUrl) return false;
  try {
    const res = await fetch(`${baseUrl.replace(/\/+$/, "")}/health`, { signal: AbortSignal.timeout(5000) });
    return res.ok && (await res.json()).status === "ok";
  } catch {
    return false;
  }
}
