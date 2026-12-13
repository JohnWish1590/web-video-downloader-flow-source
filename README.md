# Web Video Downloader Flow

**Save web videos directly as standard MP4 inside Chrome — 1.1 MB total, zero companion apps, 100% local media processing.**

Web Video Downloader Flow remuxes finite HLS (`.m3u8`), static DASH (`.mpd`), and split adaptive streams into ready-to-play **MP4** files, extracts lossless **M4A** audio, downloads timeline-accurate **SRT / VTT** subtitles, and saves full-resolution original photos from loaded X and Weibo posts directly inside your browser.

[![Version](https://img.shields.io/badge/release-v1.2.4-2563eb)](https://github.com/JohnWish1590/web-video-downloader-flow-source/releases/tag/v1.2.4)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install%20Free-15803d)](https://chromewebstore.google.com/detail/web-video-downloader-flow/elmmikiegeapdhmldobofalbmcdiekgc)
[![Product Page](https://img.shields.io/badge/Product%20Page-20s%20Demo%20Video-0f172a)](https://johnwish1590.github.io/web-video-downloader-flow-source/)

- **Install**: [Chrome Web Store](https://chromewebstore.google.com/detail/web-video-downloader-flow/elmmikiegeapdhmldobofalbmcdiekgc)
- **Live 20-Second Walkthrough & Product Page (EN / 中文)**: [johnwish1590.github.io/web-video-downloader-flow-source](https://johnwish1590.github.io/web-video-downloader-flow-source/)
- **Pricing & 3-Step Upgrade Guide**: [Pricing Page](https://johnwish1590.github.io/web-video-downloader-flow-source/pricing.html)
- **Full History**: [CHANGELOG.md](CHANGELOG.md) · **Privacy**: [PRIVACY.md](PRIVACY.md)

![Web Video Downloader Flow local in-browser pipeline](docs/assets/feature-flow-en.gif)

> **Watch the 20-second 1080p walkthrough** (hover → pick resolution → local MP4 playback → audio / subtitles / original photos) on the [Product Page](https://johnwish1590.github.io/web-video-downloader-flow-source/).

---

## What's New in v1.2.4 (Cumulative Updates Since v1.2.0)

`v1.2.4` builds on the major `v1.2.0` local MP4/M4A/subtitle architecture with four rounds of media-engine, subtitle, and popup reliability upgrades:

### 1. Lossless MP4 Muxing & Exact A/V Sync
- **Zero-companion-app MP4 output (`v1.2.0`)**: Pure-JavaScript streaming ISO BMFF muxer remuxes finite HLS (including AES-128 segments and separate audio tracks), static unencrypted DASH, and adaptive video+audio streams into standard **`.mp4`** (H.264/HEVC + AAC) locally inside Chrome, automatically falling back to **`.mkv`** for VP8/VP9/AV1/Opus streams.
- **Edit List (`edts` / `elst`) A/V sync preservation (`v1.2.1`)**: Preserves original audio/video start-time offsets and positive B-frame presentation offsets when muxing into MP4, preventing audio drift or desync on streams whose tracks do not start at `t = 0`.
- **Smart silent-video detection (`v1.2.2`)**: Detects confirmed video-only streams (DASH without audio tracks, video-only HLS `CODECS`, adaptive streams without `audioUrl`, X `tweet_video` GIFs, and faststart MP4 `moov`/`hdlr` boxes) and automatically hides the `Audio .m4a` button so users never trigger doomed audio extractions.

### 2. Timeline-Accurate, Hardened Subtitles (SRT & VTT)
- **No silent truncation or dropped segments (`v1.2.1`)**: Raised segmented HLS subtitle limit from 600 to 5,000 segments with automatic per-segment retry and explicit error reporting if any segment fails or exceeds limits.
- **HTML / error-page & malformed-cue rejection (`v1.2.1` – `v1.2.4`)**: Rejects HTTP 200 HTML login/error pages, JSON responses, invalid timestamp maps, and damaged cue blocks in both single-file and segmented WebVTT subtitles instead of silently saving broken files.
- **Accurate HLS timeline alignment (`v1.2.2` – `v1.2.4`)**: Applies `X-TIMESTAMP-MAP` (`LOCAL` / 90 kHz `MPEGTS` + 33-bit wraparound), handles `#EXT-X-DISCONTINUITY` and implicit clock resets cleanly, distinguishes continuous full-video clocks from reset clocks so cues are never double-shifted, deduplicates crossing cues across segment boundaries while preserving legitimate repeated dialogue at different timestamps, and tolerates missing header blank lines without losing opening cues.

### 3. Faster Downloads, Clearer Popup UX & Reliable Retries
- **Context-aware popup & first-screen focus (`v1.2.1`)**: Replaces generic "refresh" empty states with real page-state prompts (detecting, play video to detect, unsupported site, or restricted browser page); moves Light/Dark/System theme controls into Settings so the popup header stays a compact single row with instant EN / 中文 switching.
- **Real completion endpoints (`v1.2.1` – `v1.2.2`)**: Reads back Chrome's actual uniquified filename (e.g. `clip (1).mp4`) on completed downloads, displays the real saved file or custom folder path, keeps **Show in folder** wired to Chrome's download record, and pairs error cards with actionable next-step guidance.
- **Instant reactive updates & stable keyboard focus (`v1.2.2` – `v1.2.4`)**: Delayed subtitle tracks and audio-track detections update open popup cards automatically without switching language; task cards and footer buttons (`Retry`, `Copy diagnostic`, `Settings`) are reconciled in place so polling, late subtitles, or sibling task updates never recreate buttons or steal keyboard focus.
- **Audio-only retry fidelity (`v1.2.2` – `v1.2.4`)**: Retrying a failed `.m4a` extraction—whether it failed mid-transfer or before task creation (even across slow network responses and popup polls)—always retries as **audio-only (`.m4a`)** instead of reverting to a video download, and never leaves the audio button stuck on "Preparing…".
- **First-run notice polish (`v1.2.0` – `v1.2.1`)**: Inline one-click notice confirmation right inside the popup (plus full notice page reuse without opening duplicate tabs).

---

## Core Capabilities

| Capability | Details |
| --- | --- |
| **Native MP4 Remuxing** | Remuxes finite HLS (`.m3u8`, AES-128, separate audio), static unencrypted DASH (`.mpd`), and split adaptive streams directly to `.mp4` locally in Chrome (`.mkv` fallback for VP9/AV1/Opus). |
| **Lossless M4A Audio** | One-click audio-only extraction to `.m4a` without re-encoding from HLS, DASH, adaptive, or direct MP4 sources. |
| **Free Subtitles (SRT / VTT)** | Extracts HTML5 `<track>`, segmented HLS WebVTT, and DASH text tracks as `.srt` or `.vtt` — always free and unlimited. |
| **4-Way Concurrent HLS Prefetch** | Bounded sliding-window prefetch accelerates 1080p/4K HLS downloads while keeping ordered OPFS writes, pause/resume, and clean cancellation. |
| **Background Task Queue** | Pause, resume, cancel, reorder waiting tasks, retry failed downloads, copy redacted diagnostics, and open completed files in your folder. |
| **Original Social Photos** | Hover single-photo original download and one-click post-level ZIP archive into your chosen folder — always free and unlimited. |
| **Localization & Themes** | English & Simplified Chinese in-app UI, 10 Chrome Web Store locales, and Light / Dark / System themes. |

### Why In-Browser Instead of a Companion App?

| Dimension | Web Video Downloader Flow | Companion-App Downloaders |
| --- | --- | --- |
| **Install footprint** | **1.1 MB** Chrome extension only | Extension + 80–150 MB native installer |
| **OS security prompts** | **None** (runs inside Chrome sandbox) | Frequent antivirus / Gatekeeper warnings |
| **MP4 & M4A output** | Built-in local MP4 muxer + M4A extractor | Requires external binary to merge streams |
| **Free tier** | **5 videos/hour** + unlimited photos & subtitles | Watermarks, strict caps, or subscriptions |

---

## Supported Platforms

| Platform | Support |
| --- | --- |
| **Ordinary HTML5 Sites** | Direct MP4/WebM, finite HLS (`.m3u8`), and static unencrypted DASH (`.mpd`) with real resolution/size readout, MP4 muxing, M4A audio, and subtitles. |
| **X / Twitter** | Loaded post videos (main + replies), hover single-photo original save, and one-click batch post ZIP (always free & unlimited). |
| **Reddit** | Automatically pairs separate `v.redd.it` DASH/CMAF video and audio tracks into standard MP4 with sound, plus in-page player control. |
| **Vimeo / Twitch VOD & Clips / Dailymotion** | Quality-aware detection and in-page download button for finite VODs and clips. |
| **Bilibili & Weibo** | Bilibili multi-part quality lists; Weibo post videos and original single/batch ZIP photo downloads. |
| **YouTube / TikTok / Douyin** | **Not supported** (no page controls, embeds, Shorts, or media CDN downloads, in accordance with platform and store policy). |

---

## Free Tier & Optional Lifetime Upgrade

| Plan | Cost | Included |
| --- | --- | --- |
| **Free Forever** | **$0** (no account) | **5 completed video downloads per hour** (1-hour cooldown auto-resets; cancelled downloads refunded) · **Unlimited** subtitles & original photos · Full 1080p/4K MP4 & M4A quality · No watermarks |
| **Lifetime License** *(optional)* | **$6.99 one-time** via Stripe *(or **¥28** via WeChat in Chinese UI)* | Permanently removes the hourly video cooldown · Valid on **up to 3 devices** · Same-device reinstall reactivation · One-click device deactivation · Self-service Stripe receipt email + order ID recovery |

> Upgrade directly inside the extension's **Settings** page after installing from Chrome Web Store so your device binding stays clean and reliable.

---

## First-Run Notice & Boundaries

Before saving any file, users confirm a short usage notice (inline in the popup or via `welcome.html` / Settings):

- You initiate every download and are responsible for saving only content you are authorized to download.
- Respect website terms of service and applicable copyright law.
- The extension **never** bypasses DRM, paywalls, login restrictions, or infinite live broadcast streams.

---

## Corresponding Source & Privacy

The verified corresponding-source archive for **v1.2.4** is published in GitHub Releases:

- **Archive**: [WebVideoDownloaderFlow-corresponding-source-1.2.4.zip](https://github.com/JohnWish1590/web-video-downloader-flow-source/releases/download/v1.2.4/WebVideoDownloaderFlow-corresponding-source-1.2.4.zip)
- SHA-256: `fa83805e75b08e4c3dca0e8dc6d9f679a6b1f94e4def58475668257a0c114c85` (also recorded in `ARCHIVE-HASHES.json` in the `v1.2.4` GitHub Release and verified after publishing).

Instructions for rebuilding third-party LGPL/Apache components (`LibAV.js`, `FFmpeg`, `emfiberthreads`, `m3u8-parser`) from source are included in `BUILD-FROM-SOURCE.md` inside the archive. This public repository contains only public documentation, privacy policy, product website, and corresponding-source releases — never secrets, private server code, or store credentials.

**Privacy**: See [PRIVACY.md](PRIVACY.md). All media discovery, standard AES-128 segment handling, and MP4/M4A muxing run 100% locally inside Chrome. Photo and subtitle downloads never contact the license service, and browsing history or downloaded media are never uploaded.
