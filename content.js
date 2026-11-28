(() => {
  if (window.top !== window) return;
  const api = globalThis.browser ?? globalThis.chrome;

  function tradeUrl() {
    try {
      const url = new URL(location.href);
      if (url.protocol === "https:" && url.hostname === "www.pathofexile.com" &&
          url.pathname.startsWith("/trade/search/") && url.pathname.length > 14) return url.href;
    } catch { /* Ignore invalid navigation. */ }
    return null;
  }

  function protocolUrl(url) {
    return "poetrade://open?url=" + encodeURIComponent(url);
  }

  const initial = tradeUrl();
  if (!initial) return;
  const host = document.createElement("div");
  host.id = "prospero-trade-link-control";
  const shadow = host.attachShadow({mode: "closed"});
  shadow.innerHTML = `<style>
    :host { all: initial; position: fixed; right: 16px; bottom: 16px; z-index: 2147483647; font: 13px system-ui, sans-serif; }
    .wrap { display: flex; align-items: center; gap: 4px; padding: 4px; border: 1px solid #ad8852; border-radius: 9px; background: #202832; box-shadow: 0 4px 16px #0008; }
    a { display: block; padding: 7px 10px; border-radius: 5px; background: #f4b965; color: #17202a; font-weight: 700; text-decoration: none; white-space: nowrap; }
    a:hover, a:focus-visible { background: #ffd18e; }
    button { border: 0; padding: 4px 6px; background: transparent; color: #c8d1db; cursor: pointer; font: 16px system-ui, sans-serif; }
    button:hover { color: white; }
  </style><div class="wrap"><a id="open" href="${protocolUrl(initial)}">Open in Prospero</a><button id="dismiss" type="button" title="Hide for this tab" aria-label="Hide Prospero button">×</button></div>`;
  const link = shadow.getElementById("open");
  link.addEventListener("click", event => {
    const current = tradeUrl();
    if (!current) { event.preventDefault(); host.remove(); return; }
    link.href = protocolUrl(current);
  });
  shadow.getElementById("dismiss").addEventListener("click", () => host.remove());
  (document.body || document.documentElement).appendChild(host);

  api.storage.local.get({automatic: false}).then(settings => {
    const current = tradeUrl();
    if (!settings.automatic || !current) return;
    try {
      const key = "prospero-auto-trade-url";
      if (sessionStorage.getItem(key) === current) return;
      sessionStorage.setItem(key, current);
    } catch { /* Storage can be unavailable in a private window. */ }
    location.assign(protocolUrl(current));
  }).catch(() => {});
})();
