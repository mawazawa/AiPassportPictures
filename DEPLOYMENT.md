# 🚀 Deployment Guide for AiPassportPictures

## ⚠️ CRITICAL: Development vs Production Keys

### Clerk Authentication Keys
- **Development** (localhost): Start with `pk_test_` and `sk_test_`
- **Production** (vercel): Start with `pk_live_` and `sk_live_`

**Never mix these up!** Using dev keys in production will cause authentication failures.

## 📋 Pre-Deployment Checklist

- [ ] Get Clerk PRODUCTION keys from: https://dashboard.clerk.com
- [ ] Get Stripe LIVE mode keys (if ready for payments)
- [ ] Verify Supabase database is set up
- [ ] Test locally with `npm run build`

## 🔧 Vercel Setup Steps

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Link to GitHub Repository
```bash
vercel link
```
- Choose "Link to existing project"
- Select "AiPassportPictures"

### 4. Configure Environment Variables in Vercel Dashboard

Go to: https://vercel.com/[your-username]/aipassportpictures/settings/environment-variables

Add these variables for **Production** environment:

#### Required Variables:
```bash
# Clerk Production (GET FROM CLERK DASHBOARD - PRODUCTION INSTANCE)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_[your-production-key]
CLERK_SECRET_KEY=sk_live_[your-production-secret]

# Clerk URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://ybnhrozrvrthndibrdxj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
DATABASE_URL=postgresql://postgres:Karmaisabitch2025$@db.ybnhrozrvrthndibrdxj.supabase.co:5432/postgres

# AI Services
OPENAI_API_KEY=[your-key]
ANTHROPIC_API_KEY=[your-key]
GROQ_API_KEY=[your-key]
```

#### Optional (when ready):
```bash
# Stripe Production
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Sentry
NEXT_PUBLIC_SENTRY_DSN=xxxxx
```

### 5. Deploy to Production
```bash
vercel --prod
```

### 6. Set up Custom Domain (Optional)
```bash
vercel domains add aipassportpictures.com
```

## 🔍 Verify Deployment

1. Check build logs: https://vercel.com/[your-username]/aipassportpictures
2. Test authentication flow
3. Verify camera permissions work
4. Check Supabase connection

## 🚨 Common Issues

### Authentication Not Working
- **Issue**: Users can't sign in/up
- **Solution**: Verify you're using PRODUCTION Clerk keys (pk_live_, not pk_test_)

### Database Connection Failed
- **Issue**: Supabase queries fail
- **Solution**: Check DATABASE_URL is set correctly in Vercel

### Camera Not Working
- **Issue**: Camera doesn't initialize
- **Solution**: Ensure site is served over HTTPS (Vercel does this automatically)

## 📊 Monitoring

- **Vercel Analytics**: Built-in, check dashboard
- **Clerk Dashboard**: Monitor authentication
- **Supabase Dashboard**: Database metrics
- **Sentry**: Error tracking (when configured)

## 🔄 Updating Production

```bash
# Make changes locally
git add .
git commit -m "Update message"
git push origin main

# Vercel auto-deploys from main branch
# Or manually:
vercel --prod
```

## 🛟 Rollback

If something goes wrong:
1. Go to Vercel dashboard
2. Click on "Deployments"
3. Find previous working deployment
4. Click "..." menu → "Promote to Production"

## 📝 Important URLs

- **Production**: https://aipassportpictures.vercel.app
- **Custom Domain**: https://aipassportpictures.com (when configured)
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Clerk Dashboard**: https://dashboard.clerk.com
- **Supabase Dashboard**: https://app.supabase.com

---

Remember: **Always use PRODUCTION keys for production deployments!**