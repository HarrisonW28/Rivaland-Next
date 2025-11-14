# Deploying to Vercel

This project is configured to deploy as a **Static Site** on Vercel.

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your Git repository (GitHub, GitLab, or Bitbucket)
4. Vercel will auto-detect the settings:
   - **Framework Preset**: Other (or leave blank)
   - **Build Command**: `npm install && npm run build`
   - **Output Directory**: `.` (root)
   - **Install Command**: `npm install`
5. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. For production:
   ```bash
   vercel --prod
   ```

## Build Process

Vercel will automatically:
1. Run `npm install` to install dependencies
2. Run `npm run build` to compile Tailwind CSS
3. Serve the static files (HTML, JS, compiled CSS, assets)

## Important Notes

- The compiled CSS file (`output.css`) will be generated during build
- Make sure `output.css` is in your `.gitignore` (it's generated)
- The HTML references `output.css` which will be created during deployment
- All assets in the `assets/` folder will be served statically

## Environment Variables

No environment variables are needed for this static site.

## Custom Domain

After deployment, you can add a custom domain in the Vercel project settings.

