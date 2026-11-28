# Distribute Prospero Trade Links for Firefox

Firefox users do **not** need Developer mode. A normal Firefox installation requires a Mozilla-signed add-on file (`.xpi`). The source ZIP in this repository is **not signed** and cannot be installed permanently on normal Firefox.

## For the publisher: sign and host the add-on

1. Prepare a ZIP with `manifest.json`, the JavaScript and HTML files, and `icon_128.png` at the archive root. Do not include `.git`, documentation, or `register-host.ps1` in the add-on package.
2. Sign in to the [AMO Developer Hub](https://addons.mozilla.org/developers/). Submit a new add-on, choose **On your own** (unlisted/self-distributed), and upload the ZIP. The manifest already has the fixed add-on ID `trade-links@prospero.app`.
3. After Mozilla signs it, download the **signed XPI** from the Developer Hub. Do not rename the unsigned ZIP to `.xpi`.
4. Host that signed XPI on a web server that returns `Content-Type: application/x-xpinstall`. Add a normal link to the XPI on a top-level page. When a Firefox user clicks the link, Firefox can show its own installation prompt. A GitHub release download may instead save the file; use a host where the MIME type can be controlled if the one-click prompt is required.
5. Once that link is live, point Prospero's Firefox tile to the install page. Keep the tile disabled until the signed XPI and link exist.

For future updates, self-distributed add-ons need an update URL in `browser_specific_settings.gecko.update_url` or users must install each new signed XPI themselves. Add an update URL only after the update host is chosen.

## For Firefox users

1. Click the signed XPI installation link supplied by Prospero.
2. Review Firefox's permission prompt and select **Add**.
3. If Firefox downloads the XPI instead, open `about:addons`, choose the gear menu, select **Install Add-on From File**, choose the signed XPI, then select **Add**.

The extension also needs Prospero's native messaging host registered for Firefox. Until Prospero's installer handles that automatically, use `register-host.ps1` from this repository with the path to `Prospero.exe`:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\register-host.ps1 -ProsperoPath 'C:\Program Files\Prospero\Prospero.exe'
```

The currently published Prospero release does not yet include the native trade-link handoff. The Firefox tile should remain unavailable in that release.
