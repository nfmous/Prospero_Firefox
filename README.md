# Prospero Trade Links for Firefox

Opens Path of Exile 1 trade searches in Prospero only when you choose to. The extension asks for each link by default. Its settings page has an optional automatic mode. Path of Exile 2 links continue to open in the browser until Prospero supports PoE 2.

## Self-distribution

See the [Firefox installation and signing tutorial](INSTALL_FIREFOX.md). Normal Firefox requires a Mozilla-signed `.xpi`; users do not need Developer mode.

## Install for development

1. Use a Prospero build with native trade-link support (`--native-messaging`).
2. Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `manifest.json` from this repository.
3. Run the registration script in PowerShell:

   ```powershell
   .\register-host.ps1 -ProsperoPath 'C:\path\to\Prospero.exe'
   ```

   This registers a per-user native messaging host; Prospero does not become the default browser.

4. Open a `https://www.pathofexile.com/trade/search/...` link. Choose **Open in Prospero** or **Stay in browser**. Automatic mode is available on the prompt and in extension settings.

Temporary add-ons disappear when Firefox restarts. The native host manifest points to the exact executable path supplied above; rerun the script if that path changes.

## Scope

The extension watches only top-level PoE 1 trade-search navigation on `www.pathofexile.com`. It also recognizes PoE 2 trade URL shapes in code, but does not intercept them yet. This includes links opened by another application in Firefox, such as Path of Building.
