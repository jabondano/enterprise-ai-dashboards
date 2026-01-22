# Deployment Guide

## Cloudflare Pages (Recommended)

### Initial Setup

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/enterprise-ai-dashboards.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**

   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to Pages > Create a project
   - Connect your GitHub account
   - Select the repository

3. **Configure Build Settings**

   | Setting | Value |
   |---------|-------|
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | `/` |

4. **Add Environment Variables** (if needed)

   - `PUBLIC_API_URL` - Base URL for API calls (optional)

5. **Deploy**

   Click "Save and Deploy"

### GitHub Actions Deployment

The included workflow (`.github/workflows/deploy.yml`) automates deployment.

**Required Secrets**:

1. Go to repository Settings > Secrets > Actions
2. Add:
   - `CLOUDFLARE_API_TOKEN` - Create at Cloudflare > My Profile > API Tokens
   - `CLOUDFLARE_ACCOUNT_ID` - Found in Cloudflare Dashboard URL

### Custom Domain

1. In Cloudflare Pages project settings
2. Go to Custom domains
3. Add your domain
4. Update DNS records as instructed

## Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
npx vercel

# Follow prompts to link project
```

**Build Settings**:
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
npx netlify deploy --prod --dir=dist

# Or via dashboard
```

**Build Settings** (in netlify.toml):

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

## GitHub Pages

1. In repository Settings > Pages
2. Source: GitHub Actions
3. Create `.github/workflows/gh-pages.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - run: npm ci
      - run: npm run build

      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# Open http://localhost:4321

# Build for production
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### Build Fails

1. Check Node.js version (20+ recommended)
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Check for TypeScript errors: `npm run astro check`

### 404 Errors on Routes

For Cloudflare Pages, routes should work automatically. For other hosts, you may need to configure redirects.

### Missing Styles

1. Ensure Tailwind is configured in `astro.config.mjs`
2. Check that `tailwind.config.mjs` includes content paths
3. Verify dark mode class on `<html>` element

### Data Not Loading

1. Check JSON file paths (should be in `/public/`)
2. Verify JSON is valid (use a linter)
3. Check browser console for fetch errors

## Performance Optimization

### Enable Caching

In Cloudflare Pages, caching is automatic. For custom setups:

```
Cache-Control: public, max-age=31536000, immutable
```

### Optimize Images

Convert images to WebP and use appropriate sizes:

```html
<img src="/image.webp" width="400" height="300" loading="lazy" />
```

### Minimize Bundle Size

Check bundle with:

```bash
npm run build -- --analyze
```
