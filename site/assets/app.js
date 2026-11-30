import { matchesLesson } from "./lib.mjs";

const storageKey = "ignite2026-learning-progress-v1";
const cards = [...document.querySelectorAll(".lesson")];
const search = document.querySelector("#search");
const status = document.querySelector("#status");
const pending = document.querySelector("#pending-only");
const categoryButtons = [...document.querySelectorAll("[data-category]")];
const storageNotice = document.querySelector("#storage-notice");
let category = "all";
let completed = new Set();
let lessons;

function showNotice(message) {
  storageNotice.hidden = false;
  storageNotice.textContent = message;
}

function readProgress(ids) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved) || !saved.every((id) => typeof id === "string")) throw new Error("Invalid progress data");
    completed = new Set(saved.filter((id) => ids.has(id)));
  } catch (error) {
    console.warn("Could not read Ignite learning progress:", error);
    showNotice("저장된 진행률을 읽을 수 없습니다. 현재 페이지에서는 학습 체크를 사용할 수 있지만 이전 기록은 표시되지 않습니다.");
  }
}

function updateProgress() {
  for (const card of cards) {
    const checked = completed.has(card.dataset.id);
    card.classList.toggle("is-complete", checked);
    card.querySelector("[data-complete]").checked = checked;
  }
  document.querySelector("#progress").value = completed.size;
  document.querySelector("#progress-label").textContent = `${completed.size} / ${lessons.length} 학습 완료`;
}

function applyFilters({ updateUrl = true } = {}) {
  const options = { query: search.value, category, status: status.value, pendingOnly: pending.checked, completed };
  let count = 0;
  for (const card of cards) {
    const visible = matchesLesson(lessons.find((lesson) => lesson.id === card.dataset.id), options);
    card.hidden = !visible;
    if (visible) count++;
  }
  for (const button of categoryButtons) button.setAttribute("aria-pressed", String(button.dataset.category === category));
  document.querySelector("#result-count").textContent = `${count} / ${lessons.length}개 주제`;
  document.querySelector(".empty-state").hidden = count !== 0;
  if (updateUrl) {
    const url = new URL(location.href);
    for (const [key, value] of [["q", search.value.trim()], ["category", category === "all" ? "" : category], ["status", status.value === "all" ? "" : status.value], ["pending", pending.checked ? "1" : ""]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, "", url);
  }
}

function clearFilters() {
  search.value = "";
  category = "all";
  status.value = "all";
  pending.checked = false;
  applyFilters();
}

function restoreFilters() {
  const params = new URLSearchParams(location.search);
  search.value = params.get("q") ?? "";
  category = categoryButtons.some((button) => button.dataset.category === params.get("category")) ? params.get("category") : "all";
  status.value = [...status.options].some((option) => option.value === params.get("status")) ? params.get("status") : "all";
  pending.checked = params.get("pending") === "1";
  applyFilters({ updateUrl: false });
}

function showHashLesson() {
  const card = cards.find((item) => `#${item.id}` === location.hash);
  if (!card) return;
  if (card.hidden) clearFilters();
  card.querySelector("details").open = true;
  requestAnimationFrame(() => card.scrollIntoView({ block: "start" }));
}

async function initialize() {
  try {
    const response = await fetch(new URL("./lessons.json", import.meta.url));
    if (!response.ok) throw new Error(`Content HTTP ${response.status}`);
    lessons = (await response.json()).lessons;
    if (!Array.isArray(lessons) || lessons.length !== cards.length) throw new Error("Content mismatch");
  } catch (error) {
    console.error("Ignite interactive features unavailable:", error);
    showNotice("검색 데이터를 불러오지 못했습니다. 아래 전체 자료는 계속 읽을 수 있습니다. 새로고침하거나 인쇄용 자료를 이용하세요.");
    return;
  }
  readProgress(new Set(lessons.map((lesson) => lesson.id)));
  document.querySelector(".filters").hidden = false;
  document.querySelector(".progress-panel").hidden = false;
  for (const label of document.querySelectorAll(".complete-label")) label.hidden = false;
  updateProgress();
  restoreFilters();
  search.addEventListener("input", () => applyFilters());
  status.addEventListener("change", () => applyFilters());
  pending.addEventListener("change", () => applyFilters());
  for (const button of categoryButtons) button.addEventListener("click", () => { category = button.dataset.category; applyFilters(); });
  for (const id of ["clear-filters", "empty-reset"]) document.getElementById(id).addEventListener("click", clearFilters);
  for (const input of document.querySelectorAll("[data-complete]")) {
    input.addEventListener("change", () => {
      if (input.checked) completed.add(input.dataset.complete);
      else completed.delete(input.dataset.complete);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...completed]));
      } catch (error) {
        console.warn("Could not save Ignite learning progress:", error);
        showNotice("이 브라우저에 진행률을 저장할 수 없습니다. 현재 페이지의 체크는 유지되지만 새로고침하면 사라질 수 있습니다.");
      }
      updateProgress();
      applyFilters();
    });
  }
  window.addEventListener("hashchange", showHashLesson);
  window.addEventListener("popstate", () => { restoreFilters(); showHashLesson(); });
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link?.getAttribute("href") === location.hash) showHashLesson();
  });
  showHashLesson();
}

initialize();
