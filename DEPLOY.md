# Deploy to Cloudflare Pages (from GitHub)

Recommended path for this open-source lab: **GitHub holds the code**, **Cloudflare Pages builds and hosts** on every push to `main`.

## 1. Put the repo on GitHub

```bash
# one-time if gh auth is stale
gh auth login -h github.com

# from this directory, after committing
gh repo create soc2-2027-lab --public --source=. --remote=origin --push \
  --description "Educational SOC 2 2027 lab — proposed criteria reference, change notes, mock report example"
```

Or create an empty public repo in the GitHub UI, then:

```bash
git remote add origin git@github.com:<you>/soc2-2027-lab.git
git push -u origin main
```

## 2. Connect Cloudflare Pages to GitHub

1. Open [Cloudflare Dashboard → Workers & Pages → Create → Pages](https://dash.cloudflare.com/?to=/:account/pages)
2. **Connect to Git** → authorize GitHub → select `soc2-2027-lab`
3. Build settings:

| Setting | Value |
| --- | --- |
| Framework preset | Next.js (static export) or None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | `/` |
| Node version | `22` (Environment variable `NODE_VERSION=22` if needed) |

4. Save and deploy. Cloudflare gives you a URL like `https://soc2-2027-lab.pages.dev`.

## 3. Point the portfolio nav at the live URL

In [markjanowski.dev](https://markjanowski.dev) `src/config.ts`, set:

```ts
export const SOC2_2027_LAB_URL = 'https://soc2-2027-lab.pages.dev';
```

(Use whatever hostname Cloudflare shows, including a custom domain if you attach one.)

## Optional: deploy from your laptop with Wrangler

```bash
npx wrangler login
# or: export CLOUDFLARE_API_TOKEN=…
npm run build
npx wrangler pages deploy out --project-name=soc2-2027-lab
```

Git-connected Pages is better for an open-source project: every merge to `main` ships automatically, and contributors can open PRs without Cloudflare credentials.
