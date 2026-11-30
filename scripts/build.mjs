import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { escapeHtml as e, statuses, validateContent } from "./lib.mjs";

const data = validateContent(JSON.parse(await readFile(new URL("../content/lessons.json", import.meta.url), "utf8")));
const root = new URL("../", import.meta.url);
const output = new URL("_site/", root);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await mkdir(new URL("docs/", root), { recursive: true });

const list = (items) => `<ul>${items.map((item) => `<li>${e(item)}</li>`).join("")}</ul>`;
const sourceLinks = (lesson) => `<a href="${e(data.meta.source)}" target="_blank" rel="noopener noreferrer">공식 발표 원문 <span aria-hidden="true">↗</span><span class="sr-only"> (새 창)</span></a>` +
  [...new Set([lesson.source, ...(lesson.additionalSources ?? [])])].filter((url) => url !== data.meta.source)
    .map((url, index) => ` · <a href="${e(url)}" target="_blank" rel="noopener noreferrer">공식 추가 읽기${index ? ` ${index + 1}` : ""} <span aria-hidden="true">↗</span><span class="sr-only"> (새 창)</span></a>`).join("");

function card(lesson, index) {
  const category = data.categories.find((item) => item.id === lesson.category);
  const statusKeys = [...new Set(lesson.changes.map((change) => change.status))];
  return `<article class="lesson" id="${e(lesson.id)}" data-id="${e(lesson.id)}">
  <div class="card-top"><span class="eyebrow">${String(index + 1).padStart(2, "0")} / ${e(category.name)}</span><label class="complete-label" hidden><input type="checkbox" data-complete="${e(lesson.id)}"><span>학습 완료</span></label></div>
  <h3><a class="lesson-link" href="#${e(lesson.id)}">${e(lesson.title)}</a></h3>
  <div class="badges">${statusKeys.map((key) => `<span class="badge ${key}">${e(statuses[key])}</span>`).join("")}</div>
  <p class="summary">${e(lesson.summary)}</p>
  <p class="use-case"><strong>이럴 때 유용해요</strong> ${e(lesson.useCase)}</p>
  <details><summary>변화와 학습 포인트 읽기 <span aria-hidden="true">＋</span></summary>
    <div class="lesson-body"><h4>발표에서 달라진 점</h4>${lesson.changes.map((change) => `<div class="change"><p><strong>${e(change.label)}</strong> <span class="badge ${change.status}">${e(statuses[change.status])}</span></p><p>${e(change.detail)}</p></div>`).join("")}
    <h4>선수 지식</h4>${list(lesson.prerequisites)}<h4>학습 포인트</h4>${list(lesson.learn)}
    <div class="question"><h4>스스로 설명해 보기</h4><p>${e(lesson.question)}</p><small>이 질문은 공식 발표가 아닌 자체 학습 제안입니다.</small></div>
    <p class="sources">${sourceLinks(lesson)}</p>${lesson.sourceNote ? `<p class="source-note">${e(lesson.sourceNote)}</p>` : ""}<a class="permalink" href="#${e(lesson.id)}">이 항목 직접 링크</a></div>
  </details>
</article>`;
}

const cards = data.lessons.map(card).join("\n");
const pathHtml = data.paths.map((path, index) => `<article class="path"><span class="eyebrow">PATH 0${index + 1}</span><h3>${e(path.name)}</h3><p>${e(path.description)}</p><ol>${path.lessons.map((id) => {
  const lesson = data.lessons.find((item) => item.id === id);
  return `<li><a href="#${id}">${e(lesson.title.split(":")[0])}</a></li>`;
}).join("")}</ol></article>`).join("");
const glossary = data.glossary.map((item) => `<div><dt>${e(item.term)}</dt><dd>${e(item.meaning)}</dd></div>`).join("");
const template = await readFile(new URL("site/template.html", root), "utf8");
const html = template.replaceAll("{{TITLE}}", e(data.meta.title)).replaceAll("{{COUNT}}", String(data.lessons.length))
  .replace("{{NOTICE}}", e(data.meta.notice)).replace("{{CARDS}}", cards).replace("{{PATHS}}", pathHtml)
  .replace("{{GLOSSARY}}", glossary).replace("{{CATEGORIES}}", data.categories.map((category) => `<button type="button" data-category="${category.id}" aria-pressed="false">${e(category.name)} <span>${data.lessons.filter((lesson) => lesson.category === category.id).length}</span></button>`).join(""))
  .replace("{{STATUS_OPTIONS}}", Object.entries(statuses).map(([key, name]) => `<option value="${key}">${e(name)}</option>`).join(""));
await writeFile(new URL("index.html", output), html);
await cp(new URL("site/assets/", root), new URL("assets/", output), { recursive: true });
await cp(new URL("scripts/lib.mjs", root), new URL("assets/lib.mjs", output));
await cp(new URL("content/lessons.json", root), new URL("assets/lessons.json", output));
await writeFile(new URL(".nojekyll", output), "");

const guide = [
  `# ${data.meta.title}`, "",
  `행사: ${data.meta.eventDate} / 원문 확인: ${data.meta.checkedDate}`, "",
  data.meta.notice, "", `[전체 공식 Book of News](${data.meta.source})`, "",
  "## 읽는 방법", "",
  "1. 역할별 추천 순서로 시작하고 모르는 용어를 먼저 확인합니다.",
  "2. 항목별 핵심 변화·활용 상황·선수 지식·학습 포인트를 읽습니다.",
  "3. 자체 학습 질문을 설명한 뒤 공식 근거에서 제공 조건을 확인합니다.",
  "4. 실제 사용은 별도 구독·라이선스·지역·프로그램 가입·비용을 확인한 후 비운영 환경에서 시작합니다.", "",
  "상태는 제품 전체가 아니라 개별 기능 기준입니다. '예정'은 제공 완료가 아니며, '상태 미명시'는 추정하지 않은 항목입니다. 같은 원문 안의 넓은 소개와 세부 기능 상태가 다르면 세부 설명을 우선하며 차이를 기록했습니다.", "",
  "## 역할별 학습 순서", "",
  ...data.paths.flatMap((path) => [`### ${path.name}`, "", path.description, "", ...path.lessons.map((id, index) => `${index + 1}. [${data.lessons.find((item) => item.id === id).title}](#${id})`), ""]),
  "## 용어", "", ...data.glossary.flatMap((item) => [`- **${item.term}**: ${item.meaning}`]), "",
  ...data.categories.flatMap((category) => [
    `## ${category.name}`, "", category.description, "",
    ...data.lessons.filter((lesson) => lesson.category === category.id).flatMap((lesson) => [
      `<a id="${lesson.id}"></a>`, `### ${lesson.title}`, "", lesson.summary, "",
      "**핵심 변화 · 발표 상태**", "",
      ...lesson.changes.map((change) => `- **${change.label} — ${statuses[change.status]}**: ${change.detail}`), "",
      `**활용 상황**: ${lesson.useCase}`, "", "**선수 지식**", "", ...lesson.prerequisites.map((item) => `- ${item}`), "",
      "**학습 포인트**", "", ...lesson.learn.map((item) => `- ${item}`), "",
      `**자체 학습 질문**: ${lesson.question}`, "",
      `[공식 발표 원문](${data.meta.source})`,
      ...[...new Set([lesson.source, ...(lesson.additionalSources ?? [])])].filter((url) => url !== data.meta.source).map((url, index) => `[공식 추가 읽기${index ? ` ${index + 1}` : ""}](${url})`), "",
      ...(lesson.sourceNote ? [`**근거 링크 주의**: ${lesson.sourceNote}`, ""] : []),
    ]),
  ]),
  "## 범위와 한계", "",
  "공식 원문 전체를 확인하고 8개 학습 분야로 재구성했습니다. 모든 세부 기능의 API·가격·지원 지역·제품 문서를 망라하지는 않습니다. 발표의 미래 일정은 예정으로 남기며, 이후 출시를 추정하지 않습니다. 제품 및 상표는 해당 권리자에게 속합니다. Microsoft 공식 사이트가 아닙니다.", "",
].join("\n");
await writeFile(new URL("docs/study-guide.md", root), guide);
await writeFile(new URL("study-guide.md", output), guide);
await writeFile(new URL("guide.html", output), `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>인쇄용 · ${e(data.meta.title)}</title><link rel="icon" href="./assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="./assets/style.css"></head><body class="print-guide"><header><a href="./">← 학습 사이트</a><button type="button" id="print-button" hidden>인쇄 / PDF 저장</button></header><main><h1>${e(data.meta.title)}</h1><p>행사 ${e(data.meta.eventDate)} · 원문 확인 ${e(data.meta.checkedDate)}</p><p>${e(data.meta.notice)}</p><p><a href="${e(data.meta.source)}">전체 공식 Book of News</a> · <a href="./study-guide.md" download>Markdown 다운로드</a></p><h2>역할별 학습 순서</h2><div class="paths">${pathHtml}</div><h2>용어</h2><dl class="glossary">${glossary}</dl><h2>전체 학습 자료</h2><div class="lesson-grid">${cards}</div></main><script src="./assets/guide.js"></script></body></html>`);
console.log(`Built ${data.lessons.length} lessons across ${data.categories.length} categories; generated docs/study-guide.md and _site/.`);
