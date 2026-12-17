# CLAUDE.md — HELOC Hero

Project manifest for Claude Code. Read this first, every session. When in doubt, follow this file over your defaults.

## What this app is
HELOC Hero is a React Native (Expo SDK 54) iOS app that helps homeowners pay off their mortgage years faster using the HELOC "cycling" strategy: use a HELOC to make large periodic principal payments ("dumps"), replenish with monthly surplus, repeat. Goal: a polished, App Store-ready, revenue-generating product. Pro tier unlocks live account syncing and automation.
- Stack: React Native 0.81, Expo SDK 54, Expo Router 6, and TypeScript. The browser preview uses React Native Web; write React Native components, not Next.js/DOM/Tailwind code.
- Expo slug: heloc-hero · Bundle ID: com.jfoster2311.helochwero
- Supabase project: lpsqrjwlleewckucdlhz · Apple Team: R7C7442ZTG
- Project root in repo: /workspaces/heloc-hero/app

## THE #1 RULE: commit after every meaningful change
This project lost a large body of uncommitted work in a branch switch. Never again.
- After each change that typechecks: git add + git commit with a clear message.
- Never switch branches, reset, or clean with uncommitted work you care about.
- Push to origin at the end of every session.
- Do not run two AI tools against the repo at once on overlapping files.

## Architecture (this branch)
State/logic lives in app/lib/: onboardingStore.ts, projections.ts (computeProjection, genericProjection, formatMonths), helocScore.ts (computeHelocScore, genericHelocScore), automation.ts, theme.ts (Colors, Typography, Spacing, Radius, Shadows, CommonStyles), supabase.ts, types.ts.
Screens are Expo Router files under app/app/: tabs/, auth/, onboarding/, modals/.
supabase.ts reads keys from Constants.expoConfig.extra FIRST, then process.env. Keys live in app.json -> extra (anon key is public/safe). NOTE: empty strings in extra shadow the env fallback because ?? does not catch "".
IMPORTANT: there is NO single Zustand appStore.ts on this branch. Do not import appStore or assume selectors like selectNetWorth/selectStreak. Adapt ported features to the modules that actually exist. Verify imports against real files before writing.

## Design system — premium personal finance (via lib/theme.ts)
The target is calm, premium, and uncluttered: one clear idea per screen, plain-English copy, and a mobile-first layout. The visual direction is inspired by the supplied personal-finance reference.

### Stack and styling
- Build screens with React Native and Expo Router. Do not generate Next.js, DOM, or Tailwind code for this app.
- `app/lib/theme.ts` is the single source of truth for colors, spacing, radii, and typography. Screens read it through `app/lib/themeContext` (`createThemedStyles` / `useTheme`).
- Never hardcode colors, radii, or spacing in components, and do not add a second palette file. Keep raw palette values in theme tokens; component code uses semantic tokens.
- The app currently has the previous green theme. This guide records the target direction only; update and contrast-check the theme tokens before applying the new palette to screens.

### Palette
- Dark mode: near-black navy background `#0B1020`, raised surfaces `#131A2E`, and hairline borders `rgba(255,255,255,0.08)`.
- Light mode: off-white background `#F7F7F2`.
- Primary accent: green `#2FBF71`; secondary accent: blue `#3B82F6`; soft gold `#C9A96E` is reserved for milestones.
- Negative changes may use muted red `#E5484D`. Always include a sign and do not rely on color alone to convey meaning.
- Use no more than one accent color in a component. Treat these values as palette targets, not permission to bypass semantic tokens or contrast checks.
- Verify WCAG AA contrast in both themes: 4.5:1 for normal text and 3:1 for large text and UI boundaries. Where a target color fails for text or icons, use a measured semantic ink variant.

### Typography and layout
- Use a sans-serif UI font (Inter when available; otherwise the platform sans-serif). Do not add a font dependency without need.
- Hero numbers use 40–56pt semibold type, tight tracking, and tabular numerals where supported. Labels are 12–13pt, muted, and sentence case; avoid all-caps headings.
- Use 16–24pt screen padding, generous vertical spacing, and 16–20pt card radii. Prefer subtle surfaces and hairline borders over heavy shadows. Do not put gradients on text.
- The home screen should lead with one hero number, then one line chart, then stacked cards. Use one primary action per insight.
- Keep the bottom bar to 4–5 outline icons; show the active tab in the primary accent.

### Components to prioritize
1. Hero balance header with change since last month.
2. Line-chart card with time-range chips.
3. Goal progress card for the down-payment fund or projected mortgage payoff date.
4. Account row with a logo circle, account name, and right-aligned balance.
5. Insight card with one action button. Label payoff and savings claims as estimates, never guarantees.

### Data visualization and motion
- Line charts use a soft fill fading to transparent, no gridlines, and only a faint baseline. Put 1M, 3M, 1Y, and All range chips below the chart.
- Show positive changes in green and negative changes with a sign and muted red; ensure labels remain legible without color.
- Count-up number motion should take 300–600ms with ease-out. Cards may fade and rise about 8pt on entry; avoid bounce or flashy effects. Prefer React Native's existing animation tools over adding dependencies.

NO emojis in UI — use Ionicons sized and colored from theme tokens.
Quality bar: Apple HIG. Touch targets >=44pt, 8pt spacing, real loading/empty/error states, haptics on key interactions, safe-area correctness, smooth animations, accessibility labels.

## THE HONESTY RULE (critical — legal exposure)
Never display a claim the product cannot back up. This is finance; false claims are FTC/state-AG/App-Store-removal risk.
- NO "SOC 2 Type II Compliant", "annual third-party audits", or audit-report offers (no audit has been done).
- NO fake security features: no fake 2FA toggle, no fake "trusted devices", no fake "security audit log".
- NO "Anonymous Analytics" toggle unless an analytics SDK is actually integrated AND reflected in App Store privacy labels (currently none).
- NO data-export/retention promises ("within 24 hours", "logs retained 7 years") unless the pipeline exists.
- Security claims must be plain and true: "Encrypted in transit and at rest" is fine for Supabase; do not dress as a certification.
- Savings/payoff numbers are ALWAYS "projected/estimated", never "guaranteed". Keep disclaimer: not financial advice, not a lender.
- Do not claim "HELOC Hero LLC" unless the entity is formed.
If a feature is not built, hide the control or label it truthfully — never fake it. Auto-lock is the model: a REAL control (expo-local-authentication, locks after 15 min background) with an honest subtitle.

## Monetization rules
- Subscriptions MUST use Apple IAP (via RevenueCat), NOT Stripe-in-WebView (violates Guideline 3.1.1).
- Pro gating: lock Plaid/account-linking (live sync, dump detection, Smart Sweep, live net worth) behind Pro. Calculator, manual entry, cycle tracking, learn, projections stay FREE.
- Include "Restore Purchases" + App Store billing disclosure. "Manage Subscription" deep-links to App Store subscriptions.
- 7-day free trial (App Store Connect intro offer + RevenueCat).

## HELOC referral rules (future)
- Only recommend interest-only HELOCs with 10+ year draw period (required for cycling). Enforce with an isStrategyFit gate so a bad lender can never display.
- Disclose referrals honestly; get a fintech/lending attorney to review disclosures + licensing before enabling real referral links.

## Plaid cost discipline
- Balance = per-call; Liabilities = per-item monthly subscription. Throttle auto-refresh to ~once/12h (cache + lastSynced); allow manual refresh. Don't refresh on every mount.
- Plaid, RevenueCat, LocalAuthentication are NATIVE modules: dev/prod builds only, not Expo Go. Guard requires with try/catch.

## Build / run
- Metro: cd app && npx expo start --tunnel --clear
- Supabase keys in app.json -> extra.
- Native-module changes need a fresh EAS build: cd app && eas build --platform ios --profile development
- TypeScript clean before commit: cd app && npx tsc --noEmit (exit 0)
- Edge Functions deploy via Supabase dashboard (in-Codespace CLI hangs).

## Copy tone
Calm, confident, plain-English, premium. Lead with the user's number/benefit, label projections as estimates, never hype or guarantee.
