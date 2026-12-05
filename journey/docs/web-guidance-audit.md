# Web guidance audit

Places where the code does not follow the `modern-web-guidance` guides or `.github/copilot-instructions.md`. `yarn validate` passes, so none of these are caught by tooling.

The guides are in `~/.agents/skills/modern-web-guidance/guides/` (194 files). All of them were read except `built-in-ai`, `wasm` and `webmcp`, where only the opening paragraphs were read to confirm they do not apply. Findings were checked against the code, but nothing was run in a browser. The benchmark under batch 5 was run in Node, not on a device.

## Work plan

Work through the batches in order. Run `yarn validate` after each batch and tick the boxes as items are done. Items marked "unverified" should be checked before changing code for them.

1. Real bugs. Behavior that is broken today.
2. Quick wins. Small, low-risk, mostly mechanical changes.
3. Forms and dialogs. Accessibility wiring, validation timing, focus and dismissal.
4. Design decisions. Need your call first, and several touch many files (contrast tokens, dark mode, heading levels, typography).
5. Performance. Measure first, then fix.
6. Hardening and optional. CSP, Trusted Types and other defense in depth.

Guide advice that the project rules reject is under "Conflicts with project rules", and what is left to review is under "Follow-up".

## Decisions

- Contrast: no changes. The color contrast items were removed from this list. The two keyboard focus indicator items (`Button` and the `Select` picker) stay in batch 4.
- Color scheme: light only for now. Done: `color-scheme: light` in `src/styles/constants.scss` and `<meta name="color-scheme" content="light">` in `index.html`. Dark mode is not planned.
- Text selection: keep the global `user-select: none` in `src/styles/generic.scss`. That item was removed.
- Heading levels: done. `Heading` takes a `level` prop (default 2) and a `visuallyHidden` prop. Page and modal titles are `<h1>`, the settings page has a visually hidden `<h1>Settings</h1>`, and the sign-in title is an `<h1>`. Section headings stay `<h2>`. The look is unchanged. The Feedback overlay renders its own `<h1>`s inside its dialog.
- Typography, partly done: `text-wrap: balance` on `Heading` (not on the Feedback title and subtitle, where the size classes and wrapping are tuned by hand), `text-wrap: pretty` on `Paragraph` text, and `letter-spacing` in form fields now uses `--letter-spacing-field` (`0.055em`) instead of `1px`. `text-transform: uppercase` is deliberate and stays.
- Class modifiers: the BEM-style `--error` and `--l`, `--m` and similar modifiers are replaced by `[aria-invalid='true']` (`Input`, `Select`, `Textarea`). `Input` and `Textarea` now set `aria-invalid`, as `Select` already did. The Feedback title no longer uses a size modifier: its font size is calculated in CSS from `--longest-word` and `--chars-root`.
- Spinner: `role="progressbar"` instead of `role="status"`.
- Modal focus: no `autofocus`. The delete modal's Cancel button would be the only use, so modals keep the browser's default initial focus. Each modal has a visible Cancel button.
- Browser target: the newest stable Chrome on Android, now stated in `.github/copilot-instructions.md`. So `text-fit` and other new features are allowed without fallbacks.
- Fonts, partly done: IBM Plex Sans is loaded at 400, 600 and their italics (the 700 faces and files are removed, and `Heading` and `strong` use 600). Plex Mono is used at 500 only, so nothing is synthesized bold. The Rubik stack is the `--font-family-display` token in `src/styles/constants.scss`. `index.html` preloads the Plex Sans Regular and SemiBold files and Rubik 900 with `crossorigin`. Rubik is also preloaded for signed-in users who never see sign-in, which was accepted to keep the first paint of sign-in stable. `body` sets `font-size-adjust: 0.516` (`--font-size-adjust`, the x-height of Plex Sans and Mono, which are identical), and form controls inherit it. That scales the Arial, Helvetica and Courier fallbacks, and Plex itself is unchanged except SemiBold (0.522), which renders about 1% smaller. Rubik is left alone: its x-height (0.52) is close to Arial's. `from-font` was not used because it reads the first available font, which is the fallback while the web font loads. The thin-space `&thinsp;` around the slash in `HabitSummary` and `BarDetail` (both Plex Mono) falls back to a system font because U+2009 is outside the Latin1 subset. This is intended: Plex Mono's own U+2009 has the full 600-unit advance of a normal space, so adding it (from the 14 KB `Pi` subset) would remove the thin effect.
- Line height: unitless everywhere (`calc(4 / 3)`, `1.5`, `1.875` and similar, matching the old pixel sizes) and `body { line-height: 1.5 }`. Form controls keep the browser's `normal` unless a component sets one. `Feedback` keeps `0.9em`, which is relative. Not checked in a browser: elements that inherit from `body` now have taller lines.
- Still open: the rest of typography (`clamp()` ranges, `text-fit`, font fallbacks), the Header, motion and the other batch 4 items.

## 1. Real bugs

- [ ] `supabase/functions/send-reminders/index.ts` (lines 49-70, 72-82 and 141) extracts the local time with `Intl.DateTimeFormat#formatToParts()` and minutes-since-midnight arithmetic. The 60-minute window cannot cross midnight, so a Sunday 23:30 reminder is not due at 00:10 on Monday. Use `Temporal.ZonedDateTime`. Check Temporal support in the Deno edge runtime first.
- [ ] `src/helpers/retro.ts` (line 44) compares `habit.createdAt.slice(0, 10)`, a UTC date, with a device-local week date. A habit created near midnight lands in the wrong week. Reuse the conversion in `timeBars.ts` `getHabitStart`.
- [ ] The reminder time zone is stored only on save (`useRetroReminderMutations.ts` line 39). `NotificationsModal.tsx` (lines 74-78) closes without saving when the form is not dirty, which contradicts the text on line 142, so a traveling user keeps the old zone.

## 2. Quick wins

Instructions file

- [ ] Remove the `prefers-reduced-motion` blocks in `src/components/Modal/Modal.module.scss` (line 64) and `src/components/ParagraphGroup/ParagraphGroup.module.scss` (line 51). The instructions say animations and smooth scrolling always run.

Headers and security (`vercel.json`, `public/sw.js`, build)

- [ ] Add the low-risk response headers, which the security guide says carry little breakage risk. `vercel.json` currently sets none, and a live request to `https://journey.vercel.app/` returns only HSTS. Add `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), geolocation=(), microphone=()`, and `Content-Security-Policy: frame-ancestors 'none'` with `X-Frame-Options: DENY`. There are no iframes in `src`, so the app never needs framing.
- [ ] Add `Cross-Origin-Opener-Policy: same-origin-allow-popups` (the guide's default). `src` has no `window.open`, popups or OAuth, so plain `same-origin` would also be safe. If you add `Cross-Origin-Resource-Policy: same-origin`, leave `/logo.png` cross-origin because `index.html` uses it as the `og:image`.
- [ ] `public/sw.js` (lines 31-41) passes the push payload `url` to `openWindow` and `navigate` with no same-origin check. The payload is VAPID-authenticated, so risk is low. Resolve it with `new URL(url, self.location.origin)` and ignore other origins.
- [ ] `supabase/functions/send-reminders/index.ts` compares `x-cron-secret` with `!==`, which is not constant-time. Low risk, but use a constant-time comparison. The function has no CORS handling, which is right for a cron-only endpoint.
- [ ] Outside the guide: `vite.config.js` sets `build.sourcemap: true`, which ships source maps publicly, and `visualizer({ open: true })` writes `stats.html` and opens a browser on every build, which will also run in CI.

Loading and layout

CSS

- [ ] Single-transform states use the `transform` shorthand with no identity value on the base element. The guide wants `scale: 1` on the base, `scale: ...` on the state, and `transition: scale`. Files: `Button`, `Input`, `Select`, `Textarea`, `Pillbox`, `WeekSwitcher`, `Modal`, `Feedback` and `Spinner` (use `rotate`). `DayToggle` and `Checkbox` already do this. The `skewY` in `Feedback.module.scss` (lines 71 and 114) cannot be converted.
- [ ] `allow-discrete` is written inside the `transition` shorthand in `Modal.module.scss` (lines 96-100 and 115-118) and `ParagraphGroup.module.scss` (lines 35-38). The guide says to use a separate `transition-behavior`. Harmless in current Chrome.
- [ ] Dead or duplicate code: `SectionContainer.module.scss` (lines 12-14) targets `[is-first-on-page='true']` that no component sets, `generic.scss` (lines 9-12) repeats lines 1-7, `src/index.css` is a leftover, and `WeekSwitcher.module.scss` (lines 4-5) declares `justify-content` twice.
- [ ] Token drift: `--pill-radius` in `Pillbox` duplicates `--radius-base`, `Spinner` uses a literal `1s` instead of `--duration-turtle`, and `Modal`, `WeekSwitcher` and `DayToggle` use literal scales instead of `--scale-*` (most values, such as 0.95, 0.8 and 0.4, have no token yet, and only 1.1 matches `--scale-focus-strong`). Done: `--border-width` is now 2px and used everywhere a border or underline was a literal `2px`, and the Rubik stack is the `--font-family-display` token. The Modal backdrop `0.35` appears once and is left as it is.
- [ ] Low priority: `color-mix(in srgb, ...)` in `Button` (lines 57-61 and 68), `Select` (lines 96-100), `Notice` (lines 13-14), `Spinner` (lines 5-6) and `TimeProgress` (line 84). Use `in oklab`. Only `Button` lines 57-61 change visibly.
- [ ] Low priority: no `accent-color` is set, which affects the native time input in `NotificationsModal.tsx` (line 156). `Modal.module.scss` (line 62) sets `scrollbar-width: none` on a scrollable region, with little effect on Android.
- [ ] Low priority: static inline styles in `SignIn.tsx` (line 38) and `src/screens/SignIn.tsx` (line 69).
- [ ] Low priority: `ParagraphGroup.module.scss` (lines 24-25) uses `flex-direction: column-reverse`, so visual order differs from DOM order. Harmless today.

Dates

- [ ] `src/helpers/mappers.ts` (line 36) uses `row.remind_time.slice(0, 5)`. Use `Temporal.PlainTime.from(...).toString({ smallestUnit: 'minute' })`.
- [ ] Low priority: `week.ts` (lines 60-62) hard-codes `'en-US'`, habits are sorted by string comparison of timestamps in `HabitList.tsx` (lines 34-36) and `retro.ts` (line 42) instead of `Temporal.Instant.compare`, and `BarDetail.tsx` pluralizes months by hand instead of using `Duration#toLocaleString`.

## 3. Forms and dialogs

Fields and validation

- [ ] `src/components/Form/FieldMessage/FieldMessage.tsx`, `Input.tsx`, `Textarea.tsx`, `Select.tsx`: help and error text is not linked to its field with `aria-describedby`, errors are not announced. `Select`, `Input` and `Textarea` now set `aria-invalid`. `FieldMessage` also renders an empty `<p>` when there is no text.
- [ ] `src/components/SignIn/SignIn.tsx`: the email field only needs `spellCheck={false}`, because the guide says `autocorrect` and `autocapitalize` are always off for `type="email"`. Add `enterKeyHint` (`next` on email, `go` on password), a show/hide toggle on the password field and a "Forgot password" link.
- [ ] `src/components/ChangePassword/ChangePasswordModal.tsx` (lines 78-96): the 8-character rule only appears after a failed submit. Add `minLength={8}` and a hint.
- [ ] `ChangePasswordModal.tsx` (lines 98-119) asks for the new password twice. The guide advises against repeated fields. Remove the confirm field and add the show-password toggle.
- [ ] `ChangePasswordModal.tsx` (line 51) calls `updateUser({ password })` with no re-authentication. Check Supabase's secure password change setting.
- [ ] Hints render below the input (`Input.tsx` line 47). The guide wants format hints above so autofill popovers do not cover them. `DeleteAccountModal.tsx` (line 109) puts the "Type ... to confirm" instruction there.
- [ ] Selected or done state is shown by color only in `Pillbox.module.scss` (lines 94-97, checked option) and `DayStrip.module.scss` (lines 34-37, done day). Add a check mark or underline. `DayToggle` already has a check icon.
- [ ] Optional: textareas are fixed at `min-block-size: 96px` (`Textarea.module.scss` lines 12 and 18), while the retro textareas hold up to 2000 characters. `field-sizing: content` with a `max-block-size` would fit the content.
- [ ] Low priority and unverified: `Input.tsx` hides the suffix ("days", "months") with `aria-hidden`, so screen reader users lose the unit. No guide rule covers it.

## 4. Design decisions

Decide these first, because they touch many files.

Focus indicators

- [ ] `src/components/Button/Button.module.scss` (line 22): `outline: none`. The replacement is a small background shift (`#34495e` to `#2c3e50`) plus a scale, which is probably below the 3:1 contrast the guide requires. Not measured.
- [ ] Unverified: picker option hover and `:focus-visible` in `Select.module.scss` (lines 108-111) use `#eee` on a `#fff` picker, which is a weak keyboard focus indicator.

Forced colors

- [ ] Low priority: no `forced-colors` handling. State is carried only by background color in `Pillbox.module.scss` (checked option) and `Header.module.scss` (active underline). Chrome on Android does not support forced colors, so this has little value for the primary target.

Structure and layout

- [ ] The sticky `Header` never hides. By my estimate it is about 81px tall, or about 117px with bottom navigation (roughly 14% of an 800px viewport), and the guide says to keep fixed bars under 12%. Confirm in devtools. The guide suggests hiding it on scroll down with a `scroll-state` container query.

Typography and text scaling

- [ ] The `clamp()` font sizes in `Feedback.module.scss` and `SignIn.module.scss` use `vw` alone as the middle term (the guide combines viewport and font-relative units, for example `calc(1rem + 2vw)`), and some ranges exceed the guide's 2.5x limit: the `Feedback.module.scss` heading (30px to 150px, 5x) and `SignIn.module.scss` (line 20, 5x). At 200% zoom the viewport term falls below the floor and the text stops scaling.
- [ ] `SignIn.module.scss` (line 20) hand-tunes `15vw`. `text-fit: grow per-line-all` (Chrome 150 and later) would replace it. Keep `clamp()` as the fallback. The Feedback heading no longer has size classes: `Feedback.module.scss` calculates its font size from `--longest-word` and `--chars-root`, set by `getHeadingMetrics` (`src/components/Feedback/headingMetrics.ts`).
- [ ] Fixed pixel height on a text box inside a clipping parent: `DayStatus.module.scss` (line 2, 36px). Use `min-block-size`. `DayToggleGroup` and `Pillbox` now use `min-block-size: var(--size-touch-min)`. `Checkbox` keeps its fixed 44px square on purpose, because the box holds only an icon.
- [ ] Low priority: `TimeProgress.module.scss` (lines 54-58) uses `white-space: nowrap` with an ellipsis on the habit name. The pixel breakpoint `600px` in `Modal.module.scss` (line 87) could be `38em`. `Modal.tsx` (line 19) reads `window.matchMedia('(width < 600px)')` once, duplicating that breakpoint, with no `change` listener.
- [ ] Low priority: `text-box: trim-both cap alphabetic` would simplify the padding on `Button.module.scss` (lines 11-19) and the icon alignment in `Notice.module.scss` (lines 30-42).

Motion

- [ ] `TimeProgress.module.scss` (line 89) animates `inline-size` (layout) every frame through a registered `--progress` property. The guide prefers `opacity` and `transform`. Set the final width statically and animate `clip-path` instead.
- [ ] Low priority: the modal backdrop fade in `Modal.module.scss` (line 24) scroll-drives a registered custom property that feeds `::backdrop` opacity, which runs on the main thread. Only worth revisiting if jank shows up.
- [ ] Optional: the `motion` library is used in `Header.tsx` (underline `layoutId`), `PageTransition.tsx`, `Spinner.tsx` and `SignIn/transition.ts`. The guide prefers View Transitions for layout state changes, which would remove the `vendor-motion` chunk.

Refactors

- [ ] `calc(Nrem / 16)` appears 57 times in 22 files. Add a Sass `rem()` function, and a shared mixin for the field box that `Input`, `Select` and `Textarea` each repeat.

Privacy and browser support

- [ ] `src/lib/supabase.ts` uses the default `createClient`, so the session JWT and refresh token live in `localStorage`. This is the Supabase default for SPAs. The realistic options are a short session lifetime or accepting the risk.
- [ ] Low priority: the `settings:<userId>` key stays in `localStorage` after sign-out. It is intentional, holds no PII beyond the UUID in the key, and is removed on account deletion.

## 5. Performance

- [ ] Toggling a habit does the completed-weeks count work up to five times per render, once for each `HabitList` in the `WeekPager` slides (`HabitList.tsx` lines 29-33, `WeekPager.tsx` lines 19 and 45-58, `completedWeeks.ts`), and twice per toggle (`onMutate` and `onSuccess` in `useToggleEvent.ts`). The benchmark below measured the old streak calculation, which was heavier than the current count, so measure again. A Node micro-benchmark (V8's experimental Temporal on a desktop CPU, so not representative of a phone) measured about 31 ms for 5 habits and 915 events, and about 87 ms for 10 habits and 5,480 events, per render of five slides. Measure it first in Chrome DevTools with 4x or 6x CPU throttling, or on a real device, looking at long tasks and the Interactions track. Then compute the counts once and pass them down, and cache `weekStartOf` per date. Removing `useMemo` earlier does not change this, since each slide computed its own counts before too.
- [ ] `src/lib/router.tsx` (lines 15-16) sets `defaultPreload: 'viewport'`. All three header links are always in view, so `/settings` and its reminders fetch load at startup. Use `'intent'`. `/retro` is reached through `navigate()` on a `<Button>` (`routes/index.tsx` lines 117-125), so it is never preloaded. Use a `<Link preload="intent">`.
- [ ] Low priority: `usePushSync.ts` (line 26) and `helpers/push.ts` (lines 30-35) upsert the push subscription at every start at default priority, alongside the first data loads. Use `priority: 'low'` through a custom `fetch` for that URL, and `scheduler.postTask` where available.
- [ ] Optional: `content-visibility: auto` with `contain-intrinsic-size` on the four off-screen slides. The main cost is React render, so fixing the repeated count work helps more.

## 6. Hardening and optional

- [ ] Add a Content Security Policy, in report-only mode first. The app has no inline scripts and no third-party scripts, so the guide's nonce or hash approach adds nothing and `script-src 'self' 'report-sample'` is the practical form. A fuller policy is `default-src 'self'; connect-src 'self' https://<ref>.supabase.co; form-action 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'`. Fonts and the sound file are same-origin and larger than Vite's 4 KB inline limit, so `default-src 'self'` covers them. The only inline code is the `<style>#root:empty` block in `index.html`, which needs a `sha256-` hash in `style-src` or a move into a stylesheet. A personal app has no report collector, so use the DevTools Issues tab.
- [ ] Add `Connection-Allowlist: (response-origin "https://<ref>.supabase.co")` (Chrome 152) with `Vary: Sec-Fetch-Dest`, and serve a superset allowlist on `/sw.js`. The only outbound connections in `src` go to `VITE_SUPABASE_URL`.
- [ ] Try `require-trusted-types-for 'script'` in `Content-Security-Policy-Report-Only`. The only `innerHTML` in `src` is a read in `src/main.tsx` (line 20), but React and other dependencies may still use sinks internally.
- [ ] Optional: reject requests to `send-reminders` that carry a `Sec-Fetch-Site` header, since the cron caller is not a browser.
- Not applicable, checked in `src`, `index.html` and `public/sw.js`: cookies (the session is in `localStorage`, covered in batch 4), `postMessage` and `message` listeners, `eval`, `document.write`, `dangerouslySetInnerHTML`, external scripts and stylesheets (so no SRI), cross-origin isolation (no `SharedArrayBuffer`), `Clear-Site-Data` (sign-out is client-side, and the settings key is kept on purpose), and HSTS (already served).

## Conflicts with project rules

These are guide recommendations that the project rules reject, so they are not tracked as findings.

- The motion guide asks for `prefers-reduced-motion` handling, pause controls and static defaults for persistent animations (the infinite `Spinner` and the TimeProgress fill), and marks it mandatory for the `Modal` at 600px and wider and the `TimeProgress` stagger. The project rule says no.
- Service worker caching. No violation in the code: `public/sw.js` has push and notification-click handlers plus an empty `fetch` handler, and no caching. It is registered in `src/main.tsx` (line 37). The performance guide ("Service Workers & Caching Strategies") recommends `CacheFirst` for hashed static assets, `NetworkFirst` for HTML (falling back to cache when offline), and size and expiry limits. The project rule is online-only with no offline support unless asked. `NetworkFirst` for HTML is offline support, so it conflicts. `CacheFirst` for hashed assets only is a load-speed optimization and could be considered separately.
- `npx`. No violation in the repo: nothing in `package.json`, `scripts/`, `docs/` or `.github/` runs `npx`. The conflict is the skill's own commands (`npx -y modern-web-guidance@latest ...`). `yarn dlx modern-web-guidance@latest ...` would follow the rule if you want it enforced for the skill too, and the guides are also available locally (see `.github/copilot-instructions.md`).
- Many guides tell you to load polyfills (`scheduler-polyfill`, `temporal-polyfill`, `webauthn-polyfills`, DOMPurify, `fetchLater`). The project rule is no polyfills.
- The `switch` guide: `<input type="checkbox" switch>` is supported only by Safari, so Chrome on Android would need a polyfill. The on/off toggles are in `Preferences.tsx` (lines 23-50), `Notifications.tsx` (lines 78-86) and `NotificationsModal.tsx` (lines 118-125). Not tracked.
- Fallbacks that guides mark mandatory, which degrade gracefully instead under your rules: `scrollsnapchanging` in `Carousel.tsx` (line 45), `sibling-index()` in `TimeProgress.module.scss` (lines 8-12 and 26), `:has()` and `font-size-adjust`.
- The privacy guide recommends `Clear-Site-Data` on logout, but the settings key is kept on purpose.
- Forced-colors advice targets desktop browsers, while the primary target is Chrome on Android.
- Passkeys, `quick-sign-ins` and `verify-email-ownership` are not recommended for this email and password Supabase app. Autofill already works through the `username` and `current-password` tokens.
- Speculation rules: the guide itself says not to use them in SPAs, and the router preload is the equivalent.

## Follow-up

- [ ] Finish the review of what the guide pass did not cover.
  - Read the `journey`, `retro` and `settings` routes, `Reflection`, `Notice` and `DownloadData` in full. Only parts of them were read.
  - Read the sections of the `accessibility` guide that were skipped (images, SVG, skip links), and the `built-in-ai`, `wasm` and `webmcp` guides beyond their opening paragraphs.
  - Verify at runtime with axe or Lighthouse and manual keyboard and screen reader checks. Several findings are unconfirmed (Feedback overlay in the accessibility tree, Button focus contrast, the Header height estimate, the benchmark on a real phone, taken on the old streak calculation).
- [ ] Check areas the guides do not cover.
  - Instructions file: `yarn knip` reported two unused exports (`overallBestStreak` in `src/helpers/streak.ts`, since removed with the streak feature, and `weekStartOf` in `src/helpers/week.ts`) and 15 stale entries in `knip.json` to remove. Also check that ref callbacks guard against `null`, check that `docs/habits.md` still matches the code, and decide whether `stats.html` in the repo root (a build artifact) should be committed.
  - Backend security: review row-level security in `supabase/schema.sql`. `send-reminders` was reviewed for its time logic and its secret check, but not for how `pg_cron` calls it.
  - PWA: check manifest icons (maskable) and the notification options in `public/sw.js` such as `badge`.
  - Dependencies: check for outdated or unused packages and review bundle size.
  - Tests: check whether any exist and what they cover.
  - Loading and error states: check how routes behave while pending and on failure.
  - Touch: check for hover-only interactions on touch devices. Target sizes now use `--size-touch-min` (44px) in `Button`, `Header`, `DayToggleGroup`, `Pillbox`, `Checkbox`, `Input`, `Select` and the `WeekSwitcher` label. Still to do: the habit name button in `HabitItem.module.scss` (about 20px tall) and the `ParagraphGroup` toggle (12px text), then measure on a device.
