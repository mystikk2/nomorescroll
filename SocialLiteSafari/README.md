# SocialLite Safari (iOS Safari Web Extension)

A free, self-hosted iOS Safari Web Extension that removes **Instagram Reels & Explore**, **YouTube Shorts**, and **Snapchat Spotlight** directly inside Safari.

## Project Structure
- `SocialLiteSafari/` — Minimal SwiftUI host app with setup instructions.
- `SocialLiteSafariExtension/SafariWebExtensionHandler.swift` — Native Safari extension entry point.
- `SocialLiteSafariExtension/Resources/manifest.json` — Manifest V3 extension config.
- `SocialLiteSafariExtension/Resources/content.js` — CSS injection, `MutationObserver` cleanup, and SPA route redirects.
- `SocialLiteSafariExtension/Resources/popup.html` / `popup.js` / `popup.css` — Toggle UI accessible directly from Safari's Extensions menu.
- `project.yml` — XcodeGen specification.
- `.github/workflows/build-ios.yml` — Cloud macOS build outputting an unsigned `.ipa`.

## How to Build & Enable on iPhone
1. Push `C:\Users\cruss\.gemini\antigravity\scratch\SocialLiteSafari` to a GitHub repository.
2. Run the **Build Safari Extension iOS App** workflow in GitHub Actions and download `SocialLiteSafari-unsigned-ipa`.
3. Sideload the `.ipa` onto your iPhone using **Sideloadly**, **AltStore**, or **SideStore** (note: make sure your sideloading tool registers the extension bundle ID too—SideStore/AltStore handle app extensions automatically when prompted).
4. On iPhone, go to **Settings → Apps → Safari → Extensions → SocialLite Safari**, turn it **On**, and allow access for `instagram.com`, `youtube.com`, and `snapchat.com`.
5. Open Safari, visit `instagram.com` or `m.youtube.com`, and tap the **Extensions (puzzle)** icon in the address bar anytime to toggle rules.
