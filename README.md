## QMS Pilot

Modernized a Next.js 16 App Router project to run fully on JavaScript, added a branded login demo, and cleaned the workspace for hand-off.

### Highlights

- **JavaScript-first**: Removed TypeScript configs, type deps, and `.ts/.tsx` files. The app now uses `.jsx/.js` everywhere.
- **Demo login experience**: `/login` presents the QMS Pilot UI and posts to `/api/login`, which validates the demo credentials and returns JSON.
- **Landing page CTA**: `app/page.jsx` invites users to jump into the login flow and lists the test credentials.
- **Clean repo**: Removed duplicate scaffolds, regenerated lockfile, and verified lint/build.

### Tech Stack

- Next.js 16.2 (App Router, Turbopack dev)
- React 19
- Tailwind CSS (utility classes only – no separate config)
- ESLint 9 with the Next.js core-web-vitals preset

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```powershell
npm install
```

### Available Scripts

```powershell
npm run dev    # Start Turbopack dev server at http://localhost:3000
npm run lint   # ESLint (core-web-vitals rules)
npm run build  # Production build (Next.js)
npm run start  # Serve the build output
```

> **Note:** If you still see “multiple lockfiles detected,” remove the stray `C:\Users\benja\package-lock.json` or set `turbopack.root` in `next.config.mjs`.

### Demo Credentials

- Email / Username: `admin@example.com`
- Password: `password`

The login API is demo-only and simply returns `{ ok: true, token: "demo-token" }` for the credentials above.

### Project Structure

```
app/
	page.jsx        # Landing page w/ CTA
	login/page.jsx  # Login form (client component)
	api/login/      # Route handler validating demo creds
public/
	...             # Static assets
```

### Next Steps (optional)

- Replace the demo login with real authentication (e.g., NextAuth, custom backend, etc.).
- Remove the Turbopack warning by deleting unused lockfiles or pinning `turbopack.root`.
- Add tests (Playwright or Vitest) for the login flow once real auth exists.
