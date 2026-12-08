# TOP OF THE DOME

**Get your head in the game.** A psychedelic, tilt-to-play party guessing game for your phone.

Hold the phone on your forehead so your friends can see the screen. They shout clues and act it out. **Tilt down** when you get it (CORRECT!) and **tilt up** to pass (SKIPPED!).

Built with Next.js (App Router) + TypeScript. It has no other runtime dependencies: the animations are plain CSS, the sounds are made live with the Web Audio API, and every illustration is hand-built SVG.

---

## Run it locally

```bash
npm install
npm run dev            # http://localhost:3000
```

**Testing tilt on a real phone:** phones only share motion sensors with **HTTPS** pages, so `http://192.168.x.x:3000` won't give you tilt. You have two options:

- `npm run dev:https` (Next's self-signed certificate). Open the `https://<your-computer-ip>:3000` URL on the phone and accept the certificate warning.
- Or just deploy to Vercel (below) and test on the real HTTPS URL. This is the easiest way.

On a laptop, the game switches to tap buttons. You can also use the keyboard: **↓** for correct, **↑** to skip, **P** to pause.

## Deploy

### 1. Push to GitHub

```bash
git remote add origin https://github.com/<you>/top-of-the-dome.git
git push -u origin main
```

(The repo is already initialised with a first commit.)

### 2. Import into Vercel

1. Go to vercel.com → **Add New… → Project** → import the GitHub repo.
2. Vercel detects Next.js on its own. Don't change any settings and don't add any environment variables.
3. Click **Deploy**. Every later push to `main` deploys again automatically.

Or use the CLI: `npx vercel` and then `npx vercel --prod`.

---

## How the tilt works

`src/lib/sensors/` holds all of the sensor code:

| File | Job |
| --- | --- |
| `orientationAccess.ts` | Asks for permission (iOS needs `DeviceOrientationEvent.requestPermission()` **inside a tap**). It then waits for a real sensor reading before it reports that tilt works, and it gives a clear reason when tilt doesn't work (denied / no sensor / not HTTPS). |
| `tiltDetector.ts` | Pure logic with no browser APIs. It turns the phone's orientation into one number, **pitch** (how far the screen faces the sky or the ground). The pitch comes from the gravity vector, so it works the same in portrait and landscape and doesn't jump near vertical. |
| `useTilt.ts` | A React hook that streams smoothed sensor readings into the detector. |

The detector:

- **Calibrates** neutral from the last ~0.5 s of the 3-2-1 countdown. If a reading is wildly off (for example, the phone was lying flat), it is clamped.
- Fires only when the tilt goes past a **threshold** (Settings → Tilt sensitivity: 42° / 32° / 23°).
- Requires that the tilt is **held** for 50–90 ms, so bumps and laughter jolts don't count.
- **Locks** after each action until the phone comes back to **neutral**, and adds a short cooldown. One nod scores one card.

**Settings → Tilt test drive** shows a live meter of what the game sees, so players can check their phone before a round.

## Adding words or categories

Each category is one file in `src/data/categories/` with `easy`, `medium` and `hard` lists.

- **More words:** add strings to any list.
- **New category:** copy an existing file, change the `id`, `name`, `blurb`, `sleeve` colors/pattern and `illo`, then add it to `CATEGORIES` in `src/data/categories/index.ts`. If you want new sleeve art, add an entry in `src/components/decor/CategoryIllo.tsx`.

## Project map

```
src/
  app/                layout (fonts, viewport), page, globals.css (design system), manifest, icons
  components/
    Game.tsx          screen router + session state (deck, teams, scores)
    screens/          Home, HowTo, Settings, Category, Setup, Round (ready → countdown → play), Results
    ui/               Button, Controls (segmented / toggle), CategoryCard, Timer, FitText, Icons
    decor/            Logo, Backdrop, Pattern, shapes (stars, flowers, smileys, blobs, sunbursts,
                      wavy checkerboards), PhoneHead illustration, CategoryIllo, Confetti
  data/               category word lists
  lib/
    design/tokens.ts  palette, card themes, motion constants
    game/             deck building (no repeats across rounds), settings persistence (localStorage)
    sensors/          tilt permission, math, detector, hook
    feedback/         synthesized sound effects, haptics
    hooks/            wake lock, reduced motion
```

## Known platform limits

These are browser rules, and the game handles each one:

- **iPhone haptics:** iOS Safari doesn't let web pages vibrate. Haptics work on Android, and iPhones just skip them.
- **iPhone motion permission:** iOS asks once per visit when you press START GAME. If someone taps "Don't Allow", iOS won't ask again until the tab is fully closed and reopened. The game explains this and switches to tap buttons.
- **Full screen:** iPhone Safari can't hide its toolbars. For a true full-screen game, use **Share → Add to Home Screen**. The app ships a manifest and icons, so it opens without browser chrome.
- **Screen wake lock** keeps the display on during a round, where the browser supports it (all current iOS and Android browsers). Elsewhere the game still works, but the screen may dim.
- **In-app browsers** (Instagram, Messenger, etc.) often block motion sensors. Open the link in Safari or Chrome.
