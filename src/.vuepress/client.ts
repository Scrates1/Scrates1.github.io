import { nextTick, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { defineClientConfig } from "vuepress/client";

const VERCOUNT_API = "https://events.vercount.one/api/v2/log";
const UV_COOKIE = "vercount_uv_scrates1";
const EYE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" class="icon eye-icon" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden="true" style="margin-inline-end:0.25em;"><path d="M512 224c-212.8 0-393.6 128-464 304 70.4 176 251.2 304 464 304s393.6-128 464-304c-70.4-176-251.2-304-464-304zm0 512c-115.2 0-208-92.8-208-208s92.8-208 208-208 208 92.8 208 208-92.8 208-208 208zm0-336c-70.4 0-128 57.6-128 128s57.6 128 128 128 128-57.6 128-128-57.6-128-128-128z"/></svg>';

function isFirstVisit(): boolean {
  const hit = document.cookie.split("; ").some((c) => c === `${UV_COOKIE}=1`);
  if (!hit) {
    document.cookie = `${UV_COOKIE}=1; path=/; max-age=31536000; samesite=lax`;
  }
  return !hit;
}

async function updateArticlePageview(): Promise<void> {
  if (typeof window === "undefined") return;
  const host = window.location.hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return;

  const infoBar = document.querySelector(".vp-page-title .page-info");
  if (!infoBar) return;

  const canonicalUrl = `https://scrates1.github.io${window.location.pathname}`;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4500);

  try {
    const resp = await fetch(VERCOUNT_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: canonicalUrl, isNewUv: isFirstVisit() }),
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!resp.ok) return;
    const payload = (await resp.json()) as {
      data?: { page_pv?: number };
      page_pv?: number;
    };
    const pv = Number(payload?.data?.page_pv ?? payload?.page_pv ?? 0);
    if (!Number.isFinite(pv) || pv <= 0) return;

    const liveBar = document.querySelector(".vp-page-title .page-info");
    if (!liveBar) return;
    let badge = liveBar.querySelector<HTMLSpanElement>(".page-pageview-info");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "page-pageview-info";
      badge.setAttribute("aria-label", "阅读量");
      liveBar.appendChild(badge);
    }
    badge.innerHTML = `${EYE_SVG}<span>${pv} 阅读</span>`;
  } catch {
    window.clearTimeout(timer);
  }
}

// Homepage stays static and quiet; article pages show a subtle live read count.
export default defineClientConfig({
  setup() {
    if (typeof window === "undefined") return;
    const route = useRoute();
    const trigger = () => {
      void nextTick(() => {
        window.setTimeout(() => void updateArticlePageview(), 120);
      });
    };
    onMounted(trigger);
    watch(() => route.path, trigger);
  },
});
