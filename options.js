const api = globalThis.browser ?? globalThis.chrome;
const automatic = document.getElementById("automatic");
api.storage.local.get({automatic: false}).then(settings => { automatic.checked = settings.automatic; });
automatic.addEventListener("change", async () => {
  await api.storage.local.set({automatic: automatic.checked});
  document.getElementById("status").textContent = "Saved";
});
