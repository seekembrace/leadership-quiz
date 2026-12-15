# Leadership Compass — audience edition

One canonical app lives at the root. `leadership-quiz/index.html` redirects old links to it, preserving query parameters and fragments. Publish the **whole root folder**, not the redirect folder.

Run `python -m http.server 8080` from the root, then visit http://localhost:8080. Static hosting works; no dependencies, build, external fonts, or backend are needed.

## Live flow

Ten short team-focused statements, five ranked priorities, and one deadline scenario. About five minutes of interaction spread across the presentation. The profile describes the leader the participant **wants to become**. It is not a validated assessment or a measure of leadership skill.

Part 1 is open. Codes for parts 2–6: **DECIDE, LISTEN, METRICS, TRUST, VENN**. Codes pace the session; they are not security controls. A later QR link unlocks earlier parts for late arrivals. Open `?presenter=1` or tap the brand five times within three seconds for demo mode and copyable QR URLs. Links must use the same host/browser to keep saved answers.

Each style sums its two ratings (2–10). Final ranking breaks ties only. Ties are explained on screen, including equal ratings across all styles. The deadline scenario does not change scores. All 20 ordered style combinations have reflection content. Case-study connections are illustrative, not personality matches.

The main result contains two preferences and one experiment. Optional details contain the chart, combination lens, deadline reflection, and presentation connections. Copy produces a short aspirational summary. Save/print includes optional detail.

## Persistence and accessibility

Validated progress uses `leadership_compass_v4` in local storage. Earlier `leadership_quiz_v3` answers are deliberately not imported because the questions changed. Old data is left intact. Saving failures display a keep-this-tab-open notice. Reset clears only this edition’s progress.

Selections retain keyboard focus. Navigation focuses the heading. Ranking and copying announce concise updates. Presenter controls support Escape, focus trapping, and focus return. Motion respects device preferences. Clipboard failures are reported rather than shown as success.

No answer data is sent by the app. Hosting providers may keep normal request logs. Test the deployed QR links and printing on the devices used for the event.
