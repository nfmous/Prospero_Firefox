# Prospero Trade Links for Firefox

Adds a small **Open in Prospero** button to Path of Exile 1 trade-search pages. The page stays in Firefox until you click it. The button opens the Windows `poetrade:` handler registered by Prospero. An optional setting tries automatic opening; Firefox may still ask before launching Prospero. Path of Exile 2 links continue to open in Firefox until Prospero supports PoE 2.

## Self-distribution

See the [Firefox installation and signing tutorial](INSTALL_FIREFOX.md). Normal Firefox requires a Mozilla-signed `.xpi`; users do not need Developer mode.

## Install for development

1. Use a Prospero build that registers the `poetrade:` protocol.
2. Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `manifest.json` from this repository.
3. Open a `https://www.pathofexile.com/trade/search/...` link. Click **Open in Prospero**, then approve Firefox's external-app prompt if shown. The automatic setting is available in extension settings.

Temporary add-ons disappear when Firefox restarts.

## Scope

The extension runs only on top-level PoE 1 trade-search pages on `www.pathofexile.com`. This includes pages opened by another application in Firefox, such as Path of Building. It does not run on PoE 2 pages yet.
