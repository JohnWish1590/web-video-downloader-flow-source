# Web Video Downloader Flow

A fast, lightweight Chrome extension that saves unencrypted web videos directly as **MP4**, extracts **M4A audio**, downloads **SRT/VTT subtitles**, and saves original photos from loaded X and Weibo posts — 100% locally in your browser with **no companion app**.

Corresponding source archive for this release: **1.2.0** · [Product Page](https://johnwish1590.github.io/web-video-downloader-flow-source/) · [Pricing &amp; Upgrade](https://johnwish1590.github.io/web-video-downloader-flow-source/pricing.html) · [Changelog](CHANGELOG.md) · [Privacy Policy](PRIVACY.md)

![Web Video Downloader Flow in-browser pipeline](docs/assets/feature-flow-en.gif)

## Pricing

- **Free to install. No account required.**
- An unregistered user gets **5 completed video downloads per hour**. After the fifth video, a **1-hour cooldown** resets the counter for 5 more. Cancelled downloads never consume quota.
- **Photo and subtitle downloads are always free and unlimited**, even during a video cooldown.
- **Optional lifetime license**: **$6.99 one-time** via Stripe (or **¥28** via WeChat in Chinese UI). Removes the cooldown permanently on **up to 3 devices**, supports same-device reinstall reactivation, one-click device deactivation, and Stripe receipt email + order ID recovery.
- Media detection and remuxing run 100% locally in your browser. Photo and subtitle downloads never contact the license service.

## What it does

### Video, Audio & Subtitles

- **Native MP4 output (no companion app)**: Remuxes finite HLS (`.m3u8`, including AES-128 segments and separate audio tracks), static unencrypted DASH (`.mpd`), and adaptive video+audio streams into standard **`.mp4`** files (H.264/HEVC + AAC) locally inside Chrome. Automatically falls back to **`.mkv`** for VP8/VP9/AV1/Opus streams.
- **One-click M4A audio extraction**: Extracts the audio track from HLS, DASH, adaptive, or direct MP4 videos into **`.m4a`** without re-encoding.
- **Subtitles (SRT / VTT)**: Detects HTML5 `<track>` captions as well as HLS and DASH subtitle tracks and saves them directly as `.srt` or `.vtt`.
- **Fast concurrent HLS prefetch**: Bounded multi-segment prefetch speeds up 1080p/4K HLS downloads while preserving full pause, resume, cancel, and OPFS cleanup.
- **Clean background queue**: Pause, resume, cancel, reorder queued downloads, retry failed tasks, copy redacted diagnostics, and open the saved folder when Chrome retains the download record.
- **10 Chrome Web Store locales + Light / Dark / System themes**: Clean bilingual UI in-app plus localized store metadata across 10 languages.

### Supported Platforms

| Platform | Support |
| --- | --- |
| **Ordinary HTML5 Sites** | Direct MP4/WebM, HLS (`.m3u8`), and static unencrypted DASH (`.mpd`) with quality selector, MP4 muxing, M4A audio, and subtitles. |
| **X / Twitter** | Loaded post videos (main + comments), hover single-photo original download, and one-click batch post ZIP (always free & unlimited). |
| **Reddit** | Automatically pairs separate `v.redd.it` DASH/CMAF video and audio tracks and muxes them into MP4 with sound, plus in-page player control. |
| **Vimeo / Twitch VOD & Clips / Dailymotion** | Quality-aware detection and in-page download button for finite VODs and clips. |
| **Bilibili & Weibo** | Bilibili multi-part quality lists; Weibo post videos and original photo single/batch ZIP downloads. |
| **YouTube / TikTok / Douyin** | **Not supported** (no page controls, embeds, Shorts, or media CDN downloads). |

## First-Run Notice & User Responsibility

Before writing any file, the user confirms a brief usage notice (available inline in the popup or at `welcome.html` / Settings):

- You initiate each download and are responsible for downloading only content you have the right to save.
- Respect website terms of service and applicable copyright law.
- The extension never bypasses DRM, paywalls, login gates, or live broadcast protection.

## Corresponding Source

The corresponding-source archive for **1.2.0** is published alongside this repository:

- [WebVideoDownloaderFlow-corresponding-source-1.2.0.zip](https://github.com/JohnWish1590/web-video-downloader-flow-source/releases/download/v1.2.0/WebVideoDownloaderFlow-corresponding-source-1.2.0.zip)
- SHA-256: recorded in `ARCHIVE-HASHES.json` in the `v1.2.0` GitHub Release and verified after publishing.

Rebuilding third-party components from source is documented in `BUILD-FROM-SOURCE.md` inside the archive. This public repository contains only public documentation, privacy policy, product page, and corresponding-source release records — never secrets, internal server code, or store credentials.

## Privacy

See [PRIVACY.md](PRIVACY.md). Media discovery and remuxing happen locally in your browser. Optional license/quota requests send only random client/device identifiers, a short operation ID, and (on activation/recovery only) a hashed coarse device fingerprint or user-submitted receipt email hash over HTTPS. Page content and downloaded media are never uploaded.
