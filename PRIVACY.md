# Web Video Downloader Flow Privacy Policy

Effective date: 2026-12-09

Web Video Downloader Flow helps a user discover video, audio, and subtitle media on supported webpages they are viewing, choose an available quality, and save media that the user is authorized to save. This policy describes the extension and its optional license service.

## Information handled by the extension

The extension processes the following information locally in your browser to provide its visible downloader features:

- video/audio elements, subtitle tracks, media URLs, titles, dimensions, sizes, thumbnails, and request headers needed on the current webpage;
- the current page URL or referrer when required by the media host to fetch the media selected by the user;
- language/theme preferences, short-lived task state, download count for UI prompts, and temporary media metadata stored locally in Chrome storage;
- when using video quota or optional registration: a random client identifier, a random device identifier, a user-entered license key, an authorization token, a short operation identifier, and (during license activation only) a SHA-256 hashed coarse device fingerprint (platform, CPU core count, device memory, and time zone) used solely for same-device reinstall recovery.

YouTube downloads (including Shorts, embedded players, and media CDN sources), TikTok, and Douyin are unsupported and excluded. X/Weibo photo URLs and subtitle tracks are processed locally without contacting the license service.

## Optional authorization service

When a user downloads a video using the free quota (5 videos per hour) or activates/manages an optional license (up to 3 devices), the extension communicates over HTTPS with the Web Video Downloader Flow authorization service. The service receives only the product identifier, random client/device identifiers, the submitted license key and hashed coarse device fingerprint during activation, an authorization token when present, or a user-submitted Stripe receipt email and Checkout Session ID when using optional license recovery. The service stores only salted cryptographic hashes of emails and keys (never plaintext emails) and never receives webpage content or downloaded media files.

## Payments

Stripe processes payment details on its own checkout page. The extension does not request or store credit card numbers or banking credentials. Users who voluntarily choose manual WeChat payment may email payment proof to receive a license key; those emails are used solely to verify payment and deliver the key.

## First-run notice and user responsibility

Before writing any file, the extension requires confirming a usage notice (inline in the popup or on `welcome.html`). The acknowledgement timestamp is stored locally in Chrome storage and is never transmitted.

## Sharing, security, and limited use

We do not sell user data, use it for advertising, or build browsing profiles. All JavaScript and WASM code ships inside the extension package; no remote code is executed. All communication with the authorization service uses HTTPS.

## User choices and contact

The extension works without registration (5 free video downloads per hour; unlimited free photos and subtitles). Licensed users may deactivate a device directly from Settings at any time. For privacy questions or server-side license record requests, contact `cheung.cn@gmail.com`.
