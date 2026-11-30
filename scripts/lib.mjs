export const statuses = {
  ga: "GA · 정식 제공",
  preview: "Preview",
  private: "Private preview",
  frontier: "Frontier",
  planned: "예정 · 순차 출시",
  unspecified: "상태 미명시",
};

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

export function validateContent(data) {
  const ids = new Set();
  const categories = new Set(data.categories.map((category) => category.id));
  const checkUrl = (url) => {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") throw new Error(`HTTPS source required: ${url}`);
  };
  checkUrl(data.meta.source);
  for (const lesson of data.lessons) {
    if (!/^[a-z][a-z0-9-]*$/.test(lesson.id) || ids.has(lesson.id)) throw new Error(`Invalid or duplicate id: ${lesson.id}`);
    ids.add(lesson.id);
    if (!categories.has(lesson.category)) throw new Error(`Unknown category: ${lesson.category}`);
    for (const field of ["title", "summary", "useCase", "question", "source"]) {
      if (typeof lesson[field] !== "string" || !lesson[field].trim()) throw new Error(`Missing ${field}: ${lesson.id}`);
    }
    for (const field of ["prerequisites", "learn", "changes"]) {
      if (!Array.isArray(lesson[field]) || !lesson[field].length) throw new Error(`Missing ${field}: ${lesson.id}`);
    }
    for (const change of lesson.changes) {
      if (!Object.hasOwn(statuses, change.status) || !change.label || !change.detail) throw new Error(`Invalid change: ${lesson.id}`);
    }
    checkUrl(lesson.source);
    for (const url of lesson.additionalSources ?? []) checkUrl(url);
  }
  for (const category of categories) {
    if (!data.lessons.some((lesson) => lesson.category === category)) throw new Error(`Empty category: ${category}`);
  }
  for (const path of data.paths) {
    for (const id of path.lessons) if (!ids.has(id)) throw new Error(`Unknown path lesson: ${id}`);
  }
  return data;
}

export function matchesLesson(lesson, { query = "", category = "all", status = "all", pendingOnly = false, completed = new Set() } = {}) {
  const text = [lesson.title, lesson.summary, lesson.useCase, lesson.question, ...lesson.prerequisites,
    ...lesson.learn, ...lesson.changes.flatMap((change) => [change.label, change.detail])].join(" ").normalize("NFKC").toLocaleLowerCase("ko");
  const terms = query.normalize("NFKC").toLocaleLowerCase("ko").trim().split(/\s+/).filter(Boolean);
  return terms.every((term) => text.includes(term))
    && (category === "all" || lesson.category === category)
    && (status === "all" || lesson.changes.some((change) => change.status === status))
    && (!pendingOnly || !completed.has(lesson.id));
}
