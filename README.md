# Web Video Downloader Flow

**No save button on a webpage? Pick an available quality right on the page and save the video to your computer. On X (Twitter), save all original photos from one post together as a single ZIP.**

Web Video Downloader Flow is a lightweight desktop Chrome extension that saves compatible HTML5 videos, finite HLS (`.m3u8`), and static DASH (`.mpd`) streams as playable **MP4** files locally inside Chrome — plus optional lossless **M4A** audio extraction, free **SRT / VTT** subtitles, and unlimited original photo / post-ZIP saving — in **8 native interface languages** (English, 日本語, 한국어, Português do Brasil, Español latinoamericano, Français, 简体中文, 繁體中文).

[![Version](https://img.shields.io/badge/version-v1.3.8-2563eb)](CHANGELOG.md)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install%20Free-15803d)](https://chromewebstore.google.com/detail/web-video-downloader-flow/elmmikiegeapdhmldobofalbmcdiekgc)
[![Product Page](https://img.shields.io/badge/Product%20Page-8%20Languages-0f172a)](https://johnwish1590.github.io/web-video-downloader-flow-source/)

- **Install**: [Chrome Web Store](https://chromewebstore.google.com/detail/web-video-downloader-flow/elmmikiegeapdhmldobofalbmcdiekgc)
- **Product Page & Guides (8 Languages)**: [johnwish1590.github.io/web-video-downloader-flow-source](https://johnwish1590.github.io/web-video-downloader-flow-source/)
- **Pricing & Lifetime License**: [Pricing Page](https://johnwish1590.github.io/web-video-downloader-flow-source/pricing.html)
- **40s Demo Video**: [Watch on YouTube](https://youtu.be/7za3B4xzKSg)
- **Full History**: [CHANGELOG.md](CHANGELOG.md) · **Privacy**: [PRIVACY.md](PRIVACY.md) · **Published by JohnWish Studio** (`johnwish1590@gmail.com`)

![Web Video Downloader Flow local in-browser pipeline](docs/assets/feature-flow-en.gif)

---

## What's New in v1.3.8

- **Unified, Zero-Friction Chrome Download Settings**: Videos, original photos, post ZIPs, and subtitles all save reliably through Chrome Downloads — configure **Default quality**, an optional **Download subfolder** (blank by default so files appear straight in Chrome's Downloads folder), or **"Ask where to save each file"** directly above the fold in **Settings**.
- **Clearer Popup, Standalone Subtitle Highlight & Built-In Helper**:
  - Compact top license status strip in **Settings** puts Download Preferences first on screen, and auto-hides upgrade cards once activated.
  - Warm localized **"Buy the dev a coffee"** hover micro-interaction on the unlock button across all 8 languages, paired with transparent one-time lifetime license terms.
  - Generic webpages display **"Videos on this page"** instead of social-post wording, mark available standalone **SRT / VTT** subtitle buttons as **Free**, add a **"No video found?"** guided helper drawer (with safe page refresh that never clears site cookies), and show a redacted diagnostic preview modal before copying.
- **8 Native Languages & Free Original-Photo ZIPs**:
  - Full interface, Chrome Web Store metadata, and product website in English, 日本語, 한국어, Português do Brasil (`pt-BR`), Español latinoamericano (`es-419`), Français (`fr`), 简体中文, and 繁體中文.
  - Always-free, unlimited original photo and post-level ZIP saving on **X (Twitter)**, **Weibo**, **Pixiv (`pixiv.net`)**, and desktop **Naver Blog (`blog.naver.com`)**.

---

## Core Capabilities

| Capability | Details |
| --- | --- |
| **On-Page Quality Selection & MP4 Saving** | Detects available qualities on compatible HTML5, finite HLS (`.m3u8`, AES-128, split audio), and static unencrypted DASH (`.mpd`) streams and saves playable `.mp4` locally inside Chrome with Edit List (`edts`/`elst`) A/V sync preservation (`.mkv` fallback for VP9/AV1/Opus). No external helper app required. |
| **X (Twitter) & Supported Photo ZIPs** | Save single original images or bundle every original photo in a post into one `.zip` archive via Chrome Downloads (with optional subfolder or per-file save prompt) — always free and unlimited. |
| **Lossless M4A Audio** | One-click audio-only extraction to `.m4a` without re-encoding; automatically hides audio extraction on confirmed silent clips. |
| **Free Subtitles (SRT / VTT)** | Saves available HTML5 `<track>`, segmented HLS WebVTT (with discontinuity & `X-TIMESTAMP-MAP` alignment), and DASH text tracks as `.srt` or `.vtt` — always free and unlimited. |
| **Background Task Queue** | Pause, resume, cancel, reorder waiting tasks, retry failed downloads (preserving audio-only mode), copy redacted diagnostics, and open completed files in your download folder. |
| **8 Languages & Themes** | Native EN, JA, KO, pt-BR, es-419, FR, zh-CN, and zh-TW UI auto-matching browser locale, plus Light / Dark / System themes. |

---

## Supported Platforms & Explicit Boundaries

| Category | Support |
| --- | --- |
| **Ordinary Webpages** | Direct MP4/WebM, finite HLS (`.m3u8`), and static unencrypted DASH (`.mpd`) with detected resolutions, sizes, MP4 saving, M4A audio, and subtitles. |
| **Global Platforms** | X (Twitter) (loaded post videos + free original photos & ZIP), Reddit (`v.redd.it` merged audio+video MP4), Vimeo, Twitch VODs & Clips, Dailymotion. |
| **Japan & Korea Platforms** | Niconico (`nicovideo.jp`), TwitCasting recorded replays (`twitcasting.tv`), FC2 Video main player (`video.fc2.com`), Pixiv original photos (`pixiv.net`), CHZZK recorded VODs (`chzzk.naver.com/video/*`), desktop Naver Blog original photos (`blog.naver.com`). |
| **Chinese Platforms** | Bilibili (multi-part quality lists + homepage card hover), CCTV (`tv.cctv.com`), Weibo (post videos + free original single/batch ZIP photos). |
| **Explicitly Unsupported** | **YouTube** (including Shorts, embeds, and media CDN URLs), **TikTok**, **Douyin**, **SOOP**, infinite live broadcasts, DRM-encrypted content, paywalls, and login restrictions. |

---

## Free Use & Optional One-Time License

| Plan | Cost | Included |
| --- | --- | --- |
| **Free Forever** | **$0** (no account) | **5 completed video or M4A audio saves**, then a 1-hour wait before your allowance resets (cancelled saves do not count) · **Unlimited** original photos, post ZIPs & available SRT/VTT subtitles · Full detected MP4 & M4A quality · No watermarks |
| **Lifetime License** *(optional)* | **US$6.99 one-time** via Stripe | Removes the video wait permanently · Valid on **up to 3 devices** · No recurring subscription · Free updates for life · Same-device reinstall reactivation & one-click device deactivation |

> Upgrade directly inside the extension's **Settings** page after installing from the Chrome Web Store. A license removes the video cooldown only; it does not unlock unsupported sites or bypass access controls.

---

## Responsible Use, Corresponding Source & Privacy

- You initiate every download and are responsible for saving only content you own or have permission to save.
- Respect website terms of service and applicable copyright law.
- Verified corresponding-source archives and SHA-256 checksums (`ARCHIVE-HASHES.json`) are published in [GitHub Releases](https://github.com/JohnWish1590/web-video-downloader-flow-source/releases) (rebuilding instructions for third-party LGPL/Apache components are included in `BUILD-FROM-SOURCE.md` inside each archive).
- **Privacy**: See [PRIVACY.md](PRIVACY.md). All media discovery, standard AES-128 handling, MP4/M4A muxing, and photo ZIP packaging run 100% locally inside Chrome. Photo and subtitle downloads never contact the license service, and browsing history or downloaded files are never uploaded.

**Contact**: JohnWish Studio — `johnwish1590@gmail.com`
