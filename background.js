const api = globalThis.browser ?? globalThis.chrome;
const pending = new Set();
const allowOnce = new Map();

function gameFor(raw) {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.hostname !== "www.pathofexile.com") return null;
    if (url.pathname.startsWith("/trade/search/") && url.pathname.length > 14) return "poe1";
    if (url.pathname === "/trade2" || url.pathname.startsWith("/trade2/search/poe2")) return "poe2";
  } catch { /* Ignore invalid URLs. */ }
  return null;
}

api.webNavigation.onBeforeNavigate.addListener(async details => {
  if (allowOnce.get(details.tabId) === details.url) { allowOnce.delete(details.tabId); return; }
  if (details.frameId !== 0 || gameFor(details.url) !== "poe1" || pending.has(details.tabId)) return;
  pending.add(details.tabId);
  try {
    await api.tabs.update(details.tabId, {url: api.runtime.getURL("prompt.html?url=" + encodeURIComponent(details.url))});
  } catch { /* The tab may have closed. */ }
  finally { setTimeout(() => pending.delete(details.tabId), 1000); }
}, {url: [{hostEquals: "www.pathofexile.com", pathPrefix: "/trade/search/", schemes: ["https"]}]});

api.runtime.onMessage.addListener((message, sender) => {
  if (message?.type === "stay" && sender.tab && gameFor(message.url) === "poe1") {
    allowOnce.set(sender.tab.id, message.url);
    setTimeout(() => allowOnce.delete(sender.tab.id), 15000);
    return api.tabs.update(sender.tab.id, {url: message.url});
  }
});
