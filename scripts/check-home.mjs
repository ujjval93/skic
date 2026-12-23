// Local production server only. No cookies, remote hosts, or redirects.
const total = Number(process.argv[2] ?? 100);
const workers = Number(process.argv[3] ?? 10);
if (!Number.isInteger(total) || total < 1 || total > 2000 ||
    !Number.isInteger(workers) || workers < 1 || workers > 50) {
  throw new Error("Use 1–2000 requests and 1–50 workers");
}

async function request() {
  const start = performance.now();
  const response = await fetch("http://localhost:3000/", {
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  const html = await response.text();
  if (response.status !== 200 || !html.includes('id="school-stats"') ||
      !html.includes('id="contact"') || html.includes("NEXT_HTTP_ERROR_FALLBACK")) {
    throw new Error("Expected the school homepage, got HTTP " + response.status);
  }
  return performance.now() - start;
}

await request();
const timings = [];
let next = 0;
let failures = 0;
const start = performance.now();
await Promise.all(Array.from({ length: workers }, async () => {
  while (next++ < total) {
    try {
      timings.push(await request());
    } catch (error) {
      if (!failures++) console.error(error);
    }
  }
}));
timings.sort((a, b) => a - b);
console.log({
  total, workers, failures,
  seconds: (performance.now() - start) / 1000,
  p95ms: timings[Math.ceil(timings.length * 0.95) - 1],
});
if (failures) process.exitCode = 1;
