# Publishing

## The build
- **A static site.** No backend, and no keys in the client: everything in the browser is public. Live weather and air quality come from keyless APIs. We used Open-Meteo, which needs attribution; check their terms.
  - Sample at the place, never at the visitor's location.
  - Cache the readings: weather for about 105 min, air for about 180.
  - Retry 5 minutes after a failure.
  - Fall back to a clear sky computed from date and time.
- **Relative paths.** Hash asset names so they can be cached forever.
- **First screen first.** Download the code, shared data and the tiles around the starting view; stream the rest in the background.
  - Compress meshes with meshopt or Draco, and textures with KTX2 (Basis), falling back to WebP.
  - Our numbers: about 6 MB to the first frame and 18 MB for the whole site, on a 30 Mbps server.
- **Range requests.** Split large files into about 200 KB ranged fetches with retries, and check `Content-Range`. Many requests to one file are expected; they are not duplicates.
- **Pre-gzipped binaries.** If the client decompresses `.gz` itself, serve the raw bytes as `application/octet-stream` *without* `Content-Encoding: gzip`.

## Phones and in-app browsers
- Detect phones, tablets and in-app browsers (WeChat, QQ, Xiaohongshu, Instagram and so on) by user agent and client hints, *before* the 3D entry script loads.
- Show a light page instead:
  - the cover image;
  - one line of introduction;
  - "Open on a computer for the full experience";
  - a **Copy link** button;
  - a discreet "Try anyway" for strong tablets.
- In a desktop in-app browser, show a hint to open the default browser.
- Verify in the network panel that a phone loads no `assets/`.

This shapes your posts too. Most people tap the link on their phone, so the images or video in the post must explain the project and make people want to try it on a computer.

## Server (nginx sketch)
```nginx
location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location /        { add_header Cache-Control "no-cache"; }   # HTML revalidates with ETag
```
- Remember that an `add_header` inside a location replaces the inherited ones. Repeat any security headers there.
- Use HTTPS with automatic renewal.
- **Release layout:** `releases/<date-n>/`, with a `current` symlink switched atomically: `ln -sfn … current.tmp && mv -T current.tmp current`. Roll back by pointing it at the previous release, and keep the last 5.
- Give the builder agent an upload-only account limited to its release folder, never admin access.

## Licences and credits
- Show them in a corner and hide them together with the UI:
  - "© OpenStreetMap contributors (ODbL)";
  - "Canopy height: Meta & WRI (CC BY 4.0)";
  - the weather API's credit.
- **Open-source split.** Code under MIT. Your own art assets under CC BY 4.0. OSM-derived data stays ODbL. Third-party libraries keep their own licences: copy them into `licenses/`. List every asset's origin in `ASSETS.md`, and what you left out and why in `EXCLUDED.md`.
- **Unofficial notice:** "Unofficial work, not affiliated with <institution>". Leave out emblems, crests and government marks. Building names and inscriptions are fine.
- **Mainland China:** show no lat/lon or coordinate grid in the UI. A server outside the mainland, for example in Hong Kong, needs no ICP filing.

## Before you announce
- [ ] Cold load on the real domain from a desktop browser. Note the time to first frame.
- [ ] Phone and WeChat show the copy-link page, with no big downloads.
- [ ] Secrets scan of the repo and the diary: keys, tokens, proxy configs, usernames, local paths, IPs, emails.
- [ ] Credits visible. Unofficial notice in the README and the UI.
- [ ] Screenshots used in posts come from the current version. Old diary images may still show removed emblems.
