# AS Repair Check

A small, independent browser-based phone repair checklist. Designed for real technicians to check a device after repair and before handover. Russian interface; no accounts, server, libraries, telemetry or device identifiers.

## Запуск

Open `index.html` in a recent browser or serve these files from a static HTTPS site. No build step. For local development: `python3 -m http.server 8080`.

### Тесты
- Solid black, white, red, green and blue screen patterns (manual visual inspection).
- 8×12 touch grid with observed touch coverage and peak simultaneous contacts.
- Short quiet 440 Hz speaker test tone.
- Short vibration request when supported by the browser.
- Manual outcomes and downloadable plain-text report. No automatic pass/fail.

All tests run on the device. The exported report contains date, manual outcomes and touch statistics only. No customer data is requested or sent. A browser or OS can limit screen area, audio, vibration and input; this cannot establish hardware health, calibrate touch, check battery chemistry, or replace measurements. If a browser cannot expose a capability, use the appropriate manufacturer or bench test.

## Development

`node --test test.cjs`

Contributions welcome: reproducible bug reports for actual mobile browsers; describe OS/browser version and steps, not customer data or device serial numbers. Proposed improvements: more accessible controls, real-device compatibility documentation, translations, test fixtures.

Release: 0.1.0, initial independent implementation. No claims of existing community usage or external adoption.

License: MIT. See LICENSE in the public repository.
