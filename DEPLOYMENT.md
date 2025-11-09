# Netlify Deployment Checklist

## Pre-Deployment Setup

### 1. Environment Variables
- [ ] Create `.env` file based on `.env.example`
- [ ] Set `VITE_IMAGE_API_URL` in Netlify dashboard
- [ ] Set `VITE_IMAGE_SEARCH_URL` in Netlify dashboard
- [ ] (Optional) Set Firebase environment variables if needed

### 2. Firebase Configuration
- [ ] Update `src/firebase.ts` with your Firebase project credentials
- [ ] Enable Firebase Storage in Firebase Console
- [ ] Configure Firebase Storage security rules
- [ ] Test Firebase upload functionality locally

### 3. Code Preparation
- [ ] Remove any hardcoded API keys or secrets
- [ ] Test build locally: `pnpm build`
- [ ] Test production preview: `pnpm preview`
- [ ] Verify all images and assets load correctly
- [ ] Test search and upload functionality
- [ ] Run linter: `pnpm lint`

### 4. Repository Setup
- [ ] Push code to GitHub/GitLab/Bitbucket
- [ ] Ensure `.gitignore` is properly configured
- [ ] Verify `.env` files are NOT committed

## Netlify Deployment Steps

### Method 1: GitHub Integration (Recommended)
1. [ ] Go to [Netlify](https://app.netlify.com)
2. [ ] Click "Add new site" → "Import an existing project"
3. [ ] Connect your Git provider (GitHub, GitLab, or Bitbucket)
4. [ ] Select your repository
5. [ ] Netlify will auto-detect settings from `netlify.toml`
6. [ ] Add environment variables:
   - Site settings → Environment variables → Add
   - Add all required `VITE_*` variables
7. [ ] Click "Deploy site"
8. [ ] Wait for build to complete
9. [ ] Test deployed site

### Method 2: Netlify CLI
1. [ ] Install Netlify CLI: `npm install -g netlify-cli`
2. [ ] Login: `netlify login`
3. [ ] Initialize: `netlify init`
4. [ ] Set environment variables: `netlify env:set VITE_IMAGE_API_URL "your-url"`
5. [ ] Deploy: `netlify deploy --prod`

### Method 3: Drag and Drop
1. [ ] Build locally: `pnpm build`
2. [ ] Go to [Netlify](https://app.netlify.com)
3. [ ] Drag and drop the `dist` folder
4. [ ] Configure environment variables in site settings
5. [ ] Note: Manual re-deploy needed for updates

## Post-Deployment

### Verification
- [ ] Site loads without errors
- [ ] Images display correctly
- [ ] Search functionality works
- [ ] Upload functionality works
- [ ] Responsive design works on mobile
- [ ] All routes work (no 404 errors on refresh)
- [ ] Console has no errors
- [ ] Network requests complete successfully

### Performance
- [ ] Run Lighthouse audit
- [ ] Check page load times
- [ ] Verify images are optimized
- [ ] Check bundle size

### Configuration
- [ ] Set up custom domain (optional)
- [ ] Configure SSL certificate (auto-enabled)
- [ ] Set up deploy previews for PRs
- [ ] Configure branch deploys if needed

### Monitoring
- [ ] Set up Netlify Analytics (optional)
- [ ] Configure error notifications
- [ ] Monitor build logs for warnings

## Troubleshooting

### Build Fails
- Check build logs in Netlify dashboard
- Verify all dependencies are in `package.json`
- Ensure Node version matches (set in `netlify.toml`)
- Check for TypeScript errors

### Environment Variables Not Working
- Variables must start with `VITE_`
- Redeploy after adding/changing variables
- Check variable names match exactly (case-sensitive)

### 404 on Route Refresh
- Verify `_redirects` file is in `public/` folder
- Check `netlify.toml` redirect configuration

### Images Not Loading
- Check Firebase configuration
- Verify Storage rules in Firebase Console
- Check CORS settings for external APIs
- Verify API URLs in environment variables

## Continuous Deployment

Once set up with Git integration:
- [ ] Push to main branch → auto-deploy to production
- [ ] Open PR → auto-deploy preview
- [ ] Merge PR → auto-deploy to production

## Useful Netlify CLI Commands

```bash
# Check deploy status
netlify status

# View site
netlify open

# View logs
netlify logs

# Set environment variable
netlify env:set VARIABLE_NAME "value"

# List environment variables
netlify env:list

# Run build locally
netlify build

# Deploy preview
netlify deploy

# Deploy to production
netlify deploy --prod
```

## Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Documentation](https://react.dev/)

---

Last updated: November 2025
