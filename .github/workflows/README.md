# GitHub Actions Workflows

## E2E Tests

**File:** `e2e.yml`

Runs the Playwright suite (`tests/`) against the production build on every pull request to `main` or `develop` and on every push to `develop`, in Chromium desktop and Pixel 5. A manual run (**Actions → E2E Tests → Run workflow**) adds Firefox, WebKit and Mobile Safari. No secrets needed: tests mock every `/api` route, and the build uses a placeholder `RESEND_API_KEY`. The HTML report is uploaded as the `playwright-report` artifact (14 days).

**A tree that already passed is not tested again.** A passing run uploads a tiny artifact named `e2e-passed-<tree>`, where `<tree>` is the git tree hash of what it tested. The next run looks that name up first and, if a run from this repository already left it, skips the build and tests and reports success. A feature PR tests the merge of the branch into `develop`; the squash merge that follows holds the same tree, and so does the release PR from `develop` to `main`. So one release runs the suite once, on the release PR, instead of three times. A manual run with every browser never skips. Markers expire after 14 days.

To block merges on it, add **E2E Tests / e2e** as a required status check in the branch protection rules for `main` and `develop`.

## Notify New Blog Post

**File:** `notify-new-blog.yml`

### Purpose

Automatically detects when a new blog post is added to the repository and sends email notifications to all newsletter subscribers (on `main` branch) or shows a preview summary (on `develop` branch).

### How It Works

**On `main` branch (Production):**
1. **Trigger:** Runs when changes are pushed to `main` in `src/lib/data/blog/*.ts`
2. **Detection:** Identifies newly added blog files (not modified files)
3. **Extraction:** Extracts blog metadata (title, slug, excerpt, image) from the new file
4. **Notification:** Calls the newsletter API to send emails to all subscribers
5. **Summary:** Shows confirmation that emails were sent

**On `develop` branch (Preview):**
1. **Trigger:** Runs when changes are pushed to `develop` in `src/lib/data/blog/*.ts`
2. **Detection:** Identifies newly added blog files (not modified files)
3. **Extraction:** Extracts blog metadata (title, slug, excerpt, image) from the new file
4. **Preview:** Shows what will happen when merged to main (NO emails sent)
5. **Summary:** Displays blog details and pending actions

### Workflow Steps

```yaml
1. Checkout code (with last 2 commits for comparison)
2. Setup Node.js 20
3. Detect new blog files using git diff
4. Extract blog data using extract-blog-data.js script
5. Send notification via API call
6. Generate summary in GitHub Actions UI
```

### Environment Variables

The workflow uses the following secrets:

- `NEWSLETTER_SECRET` (required): sent as `Authorization: Bearer …`. The notification endpoint rejects any call without it, so the production step fails with HTTP 401 if it is missing.
  - Must be the same value as `NEWSLETTER_SECRET` in the Vercel environment
- `SITE_URL` (optional): The base URL of your site
  - Default: `https://listerineh.dev`
  - Can be set as a GitHub secret for different environments

### Setting Up

1. **Required:** Add `NEWSLETTER_SECRET` as a GitHub secret (Repository Settings → Secrets and variables → Actions), with the same value as in Vercel
2. **Optional:** Add `SITE_URL` as a GitHub secret if you need a different URL:
   - Go to Repository Settings → Secrets and variables → Actions
   - Add new secret: `SITE_URL` with value `https://your-domain.com`

### Usage

#### Testing in Develop (Preview Mode)

Create and test your blog post in the `develop` branch first:

```bash
# Create new blog post
touch src/lib/data/blog/my-awesome-post.ts

# Add content to the file (title, excerpt, etc.)

# Commit and push to develop
git add src/lib/data/blog/my-awesome-post.ts
git commit -m "feat: add new blog post about awesome topic"
git push origin develop
```

The workflow will automatically:
- ✅ Detect the new file
- ✅ Extract the blog data
- ✅ Show a preview summary
- ⚠️ **NOT send emails** (preview mode)

#### Publishing to Production

Once you're happy with the preview, merge to main:

```bash
# Merge develop to main
git checkout main
git merge develop
git push origin main
```

The workflow will automatically:
- ✅ Detect the new file
- ✅ Extract the blog data
- ✅ **Send notifications to all subscribers**
- ✅ Show a confirmation summary

### Monitoring

You can monitor the workflow execution in:
- **GitHub Actions tab** in your repository
- **Summary page** shows the blog title, slug, and notification status
- **Logs** show detailed information about each step

### Troubleshooting

**Workflow doesn't trigger:**
- Ensure the file is in `src/lib/data/blog/` directory
- Ensure the file has `.ts` extension
- Ensure it's a new file (added, not modified)
- Check that you pushed to `main` branch

**Notification fails:**
- Check that your site is accessible at `SITE_URL`
- Verify the API endpoint `/api/newsletter/send-blog-notification` is working
- HTTP 401: the `NEWSLETTER_SECRET` GitHub secret is missing or differs from the one in Vercel
- Check the workflow logs for detailed error messages

**Data extraction fails:**
- Ensure the blog file follows the correct format
- Title and slug are required fields
- Check the `extract-blog-data.js` script logs

### Example Output

**On `develop` branch (Preview Mode):**

```
📝 New Blog Post Detected (Preview Mode)

Environment: Preview (develop)
Title: Building Modern Web Apps with Next.js
Slug: building-with-nextjs
Excerpt: Learn how to build scalable applications...
Image URL: https://listerineh.dev/images/blog/nextjs-guide.webp

📋 What will happen when merged to main:

- ✉️ Email notifications will be sent to all subscribers
- 🔗 Blog will be available at: https://listerineh.dev/blog/building-with-nextjs
- 📊 Notification stats will be tracked

⚠️ Note: No emails were sent in preview mode
```

**On `main` branch (Production):**

```
📧 Blog Notification Sent

Environment: Production
Title: Building Modern Web Apps with Next.js
Slug: building-with-nextjs
URL: https://listerineh.dev/blog/building-with-nextjs

✅ Subscribers have been notified! 🎉
```

---

## Revalidate Cache on Deploy

**File:** `revalidate-on-deploy.yml`

### Purpose

Automatically revalidates all cached pages after every deployment to ensure visitors always see the latest content without needing to hard refresh.

### How It Works

**On every push to `main`:**
1. **Wait:** Waits 60 seconds for Vercel deployment to complete
2. **Revalidate Main Pages:** Invalidates cache for home, blog listing, and static pages
3. **Revalidate Blog Posts:** Fetches blog posts from sitemap and revalidates up to 20 most recent
4. **Summary:** Shows confirmation of all revalidated routes

### Workflow Steps

```yaml
1. Wait for Vercel deployment (60 seconds)
2. Revalidate main pages (/, /blog, /why, /privacy, /terms)
3. Fetch blog posts from sitemap.xml
4. Revalidate each blog post
5. Generate summary in GitHub Actions UI
```

### Environment Variables

Required secrets:

- `SITE_URL` (optional): The base URL of your site
  - Default: `https://listerineh.dev`
  - Can be set as a GitHub secret

- `REVALIDATE_SECRET` (required): Secret token for revalidation API
  - Must be set in GitHub secrets
  - Same value as in Vercel environment variables

### Setting Up

1. **Generate a revalidation secret:**
   ```bash
   openssl rand -base64 32
   ```

2. **Add to GitHub Secrets:**
   - Go to Repository Settings → Secrets and variables → Actions
   - Add new secret: `REVALIDATE_SECRET` with the generated value

3. **Add to Vercel:**
   - Go to Vercel Project Settings → Environment Variables
   - Add: `REVALIDATE_SECRET` with the same value

### Manual Revalidation

You can also trigger revalidation manually:

#### Using GitHub Actions UI:
1. Go to Actions tab
2. Select "Revalidate Cache on Deploy"
3. Click "Run workflow"
4. Select branch (main)
5. Click "Run workflow"

#### Using the Script:
```bash
# Set your secret
export REVALIDATE_SECRET=your-secret-here

# Revalidate all main pages
./scripts/revalidate-cache.sh

# Revalidate specific blog post
./scripts/revalidate-cache.sh the-first-digital-death

# Revalidate everything (including all blog posts)
./scripts/revalidate-cache.sh --all
```

### What Gets Revalidated

**Main Pages:**
- `/` - Home page
- `/blog` - Blog listing
- `/why` - Why page
- `/privacy` - Privacy policy
- `/terms` - Terms of service

**Blog Posts:**
- Up to 20 most recent blog posts from sitemap
- Automatically detected and revalidated

### Benefits

✅ **No Hard Refresh Needed**
- Visitors see latest content immediately
- No cache staleness issues

✅ **Automatic**
- Runs on every deploy
- No manual intervention required

✅ **Comprehensive**
- Revalidates all important pages
- Includes blog posts

✅ **Fast**
- Parallel revalidation
- Completes in ~30 seconds

### Monitoring

Monitor revalidation in:
- **GitHub Actions tab** → "Revalidate Cache on Deploy"
- **Summary page** shows all revalidated routes
- **Logs** show detailed status for each route

### Troubleshooting

**Revalidation fails:**
- Verify `REVALIDATE_SECRET` is set correctly in both GitHub and Vercel
- Check that the API endpoint `/api/revalidate` is accessible
- Ensure the secret matches in both places

**Some routes not revalidated:**
- Check sitemap.xml is accessible
- Verify routes exist in the application
- Check workflow logs for specific errors

**Deployment timing issues:**
- Increase wait time in workflow if Vercel takes longer
- Default is 60 seconds, adjust if needed

### Example Output

```
🔄 Cache Revalidation Complete

All pages and blog posts have been revalidated after deployment.

Revalidated Routes:
- ✅ Home page
- ✅ Blog listing
- ✅ Blog posts (up to 20 most recent)
- ✅ Static pages (why, privacy, terms)

Next Steps:
- Cache will be fresh for all visitors
- ISR will continue to regenerate pages every 60 seconds
- New content will be immediately visible
```
