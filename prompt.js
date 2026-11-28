const api = globalThis.browser ?? globalThis.chrome;
const raw = new URL(location.href).searchParams.get("url");
let target;
try {
  const url = new URL(raw);
  if (url.protocol === "https:" && url.hostname === "www.pathofexile.com" && url.pathname.startsWith("/trade/search/") && url.pathname.length > 14) target = url.href;
} catch { /* Invalid link. */ }
const status = document.getElementById("status");
const open = document.getElementById("open");
const browser = document.getElementById("browser");
const automatic = document.getElementById("automatic");
document.getElementById("link").textContent = target || "Invalid trade link";
if (!target) { open.disabled = browser.disabled = true; }

async function send() {
  open.disabled = true;
  status.textContent = "Opening Prospero…";
  try {
    const reply = await api.runtime.sendNativeMessage("app.prospero.trade_links", {url: target, game: "poe1"});
    if (!reply?.ok) throw new Error(reply?.error || "Prospero did not respond");
    status.textContent = "Opened in Prospero. You can close this tab.";
    browser.disabled = true;
  } catch (error) {
    status.textContent = `Could not open Prospero: ${error.message}. You can stay in the browser instead.`;
    open.disabled = false;
  }
}
open.addEventListener("click", send);
browser.addEventListener("click", () => api.runtime.sendMessage({type: "stay", url: target}));
automatic.addEventListener("change", () => api.storage.local.set({automatic: automatic.checked}));
api.storage.local.get({automatic: false}).then(settings => {
  automatic.checked = settings.automatic;
  if (settings.automatic && target) send();
});
