import { tick } from "svelte";
import { reduceMotion } from "./motion";
import { findPost, loadPost } from "./writing/posts.svelte.ts";

export const router = $state({ path: location.pathname });

let homeScroll = 0;

async function swap(path: string, hash: string, restore: boolean) {
  if (router.path === "/") homeScroll = scrollY;
  router.path = path;
  await tick();
  const target = hash && document.getElementById(hash.slice(1));
  if (target) target.scrollIntoView();
  else scrollTo(0, restore && path === "/" ? homeScroll : 0);
}

async function go(path: string, hash = "", restore = false) {
  await loadPost(findPost(path));
  if (!document.startViewTransition || reduceMotion()) {
    await swap(path, hash, restore);
    return;
  }
  document.startViewTransition(() => swap(path, hash, restore));
}

function onClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element).closest("a");
  if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === router.path) {
    if (!url.hash) {
      e.preventDefault();
      scrollTo({ top: 0 });
    }
    return;
  }
  e.preventDefault();
  history.pushState({}, "", url.pathname + url.search + url.hash);
  go(url.pathname, url.hash, !url.hash);
}

export function goHome() {
  history.pushState({}, "", "/");
  go("/", "", true);
}

function onPop() {
  if (location.pathname !== router.path) go(location.pathname, location.hash, true);
}

export function startRouter() {
  history.scrollRestoration = "manual";
  document.addEventListener("click", onClick);
  addEventListener("popstate", onPop);
  return () => {
    document.removeEventListener("click", onClick);
    removeEventListener("popstate", onPop);
  };
}
