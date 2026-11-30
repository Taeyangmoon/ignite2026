import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { matchesLesson, validateContent, escapeHtml } from "../scripts/lib.mjs";

const data = JSON.parse(await readFile(new URL("../content/lessons.json", import.meta.url), "utf8"));
const find = (id) => data.lessons.find((lesson) => lesson.id === id);

test("all lessons have evidence, prerequisites, learning points and valid path references", () => {
  assert.equal(validateContent(data), data);
  const invalid = structuredClone(data);
  invalid.paths[0].lessons.push("missing-lesson");
  assert.throws(() => validateContent(invalid), /Unknown path lesson/);
  const duplicate = structuredClone(data);
  duplicate.lessons.push(duplicate.lessons[0]);
  assert.throws(() => validateContent(duplicate), /duplicate id/);
});

test("search covers supporting learning text, ignores case, combines terms and filters by category", () => {
  assert.ok(matchesLesson(find("confidential"), { query: "tee 민감" }));
  assert.ok(matchesLesson(find("copilot-sdk"), { query: "RUST 멀티테넌트", category: "github" }));
  assert.ok(!matchesLesson(find("copilot-sdk"), { query: "RUST 미존재" }));
  assert.ok(!matchesLesson(find("copilot-sdk"), { query: "Rust", category: "azure" }));
  assert.ok(matchesLesson(find("redis"), { query: "   " }));
});

test("status filter finds individual features, not a misleading overall product status", () => {
  assert.ok(matchesLesson(find("model-choice"), { status: "ga" }));
  assert.ok(matchesLesson(find("model-choice"), { status: "private" }));
  assert.ok(matchesLesson(find("model-choice"), { status: "unspecified" }));
  assert.ok(!matchesLesson(find("fabric-horizondb"), { status: "ga" }));
  assert.ok(matchesLesson(find("fabric-horizondb"), { status: "preview" }));
  assert.ok(!matchesLesson(find("copilot-code"), { status: "ga" }));
  assert.ok(matchesLesson(find("copilot-code"), { status: "planned" }));
});

test("pending filter excludes only completed lessons", () => {
  const completed = new Set(["redis"]);
  assert.ok(!matchesLesson(find("redis"), { pendingOnly: true, completed }));
  assert.ok(matchesLesson(find("sql"), { pendingOnly: true, completed }));
  assert.ok(matchesLesson(find("redis"), { completed }));
});

test("build emits every lesson and its sources consistently in site and Markdown", async () => {
  execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: new URL("../", import.meta.url), stdio: "pipe" });
  const html = await readFile(new URL("../_site/index.html", import.meta.url), "utf8");
  const guide = await readFile(new URL("../docs/study-guide.md", import.meta.url), "utf8");
  assert.equal((html.match(/class="lesson"/g) ?? []).length, data.lessons.length);
  for (const lesson of data.lessons) {
    assert.ok(html.includes(`id="${lesson.id}"`), lesson.id);
    assert.ok(html.includes(escapeHtml(lesson.title)), lesson.id);
    assert.ok(guide.includes(lesson.title), lesson.id);
    assert.ok(guide.includes(lesson.summary), lesson.id);
    assert.ok(html.includes(`href="${escapeHtml(lesson.source)}"`), lesson.source);
    for (const change of lesson.changes) assert.ok(guide.includes(change.detail));
  }
  const anchorTargets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  for (const target of anchorTargets) assert.ok(html.includes(`id="${target}"`), target);
  assert.equal(await readFile(new URL("../_site/study-guide.md", import.meta.url), "utf8"), guide);
  assert.deepEqual(JSON.parse(await readFile(new URL("../_site/assets/lessons.json", import.meta.url), "utf8")), data);
  assert.ok(!html.includes("{{"));
});

test("generated text escapes HTML instead of accepting markup", () => {
  assert.equal(escapeHtml('<script x="a">&</script>'), "&lt;script x=&quot;a&quot;&gt;&amp;&lt;/script&gt;");
});
