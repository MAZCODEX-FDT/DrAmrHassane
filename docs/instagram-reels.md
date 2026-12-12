# Instagram reels on the website

The "Answers in a minute" section shows the clinic's latest Instagram reels by itself.
Every 6 hours (and on every push to `main`) the deploy workflow runs
`scripts/fetch-reels.mjs`, which saves the newest reels and their cover images into
the site. Tapping a reel plays it on the page through Instagram's own embed player.

Until Instagram is connected, the section shows three placeholder cards, and the build
never fails because of Instagram.

## Option A (recommended): Behold, free, no token to renew

1. The clinic Instagram must be a **Professional** account (Business or Creator):
   Instagram app → Settings → Account type and tools → Switch to professional account.
2. Go to https://behold.so, sign up, and choose **Connect Instagram** with the clinic account.
3. Create a **JSON feed** (not a widget). Copy its URL, it looks like
   `https://feeds.behold.so/AbC123...`.
4. In GitHub: repository **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `INSTAGRAM_FEED_URL`
   - Value: the feed URL
5. Actions → "Deploy to GitHub Pages" → **Run workflow**. Reels appear within a few minutes.

The free Behold plan returns the latest 6 posts, which is what the section shows.
Behold handles Instagram's tokens, so nothing expires.

## Option B: Instagram API directly (no third party)

1. Professional Instagram account (as above).
2. On https://developers.facebook.com create an app → add the **Instagram** product →
   "API setup with Instagram login" → add the clinic account as a tester and
   **Generate token** (permission `instagram_business_basic`).
3. Save it as the repository secret `INSTAGRAM_ACCESS_TOKEN`.

The token lasts 60 days. Each build asks Instagram to refresh it, but if the site goes
more than 60 days without a successful build, generate a new one. Option A avoids this.

If both secrets exist, `INSTAGRAM_FEED_URL` is used.
