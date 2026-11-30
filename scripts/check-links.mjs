import { readFile } from "node:fs/promises";

const data = JSON.parse(await readFile(new URL("../content/lessons.json", import.meta.url), "utf8"));
const urls = [...new Set([data.meta.source, ...data.lessons.flatMap((lesson) => [lesson.source, ...(lesson.additionalSources ?? [])])])];
const results = [];
let next = 0;
async function check(url) {
  try {
    const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(25000) });
    await response.body?.cancel();
    return { url, status: response.status, resolved: response.url, ok: response.ok };
  } catch (error) {
    return { url, ok: false, error: error.message };
  }
}
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    const result = await check(url);
    results.push(result);
    console.log(JSON.stringify(result));
  }
}));
const failed = results.filter((result) => !result.ok);
console.log(`Checked ${results.length} unique official URLs; ${failed.length} unavailable or blocked.`);
if (failed.length) process.exitCode = 1;
