# 🔐 Google OAuth - Complete Setup Guide

## ✅ Code Status: READY

All code for Google OAuth is implemented and ready. You just need to configure external services.

---

## 📋 What You Need to Configure

### 1️⃣ Google Cloud Console
### 2️⃣ Supabase Dashboard

**Time Required**: 15-20 minutes

---

## 🚀 Step-by-Step Instructions

### PART 1: Google Cloud Console Setup

#### Step 1: Create/Select Project
1. Go to: **https://console.cloud.google.com/**
2. Sign in with your Google account
3. Click the project dropdown (top-left, near "Google Cloud")
4. Click **"NEW PROJECT"** or select existing project
5. Name it: **"Echoes of the Past"**
6. Click **"CREATE"**

#### Step 2: Enable Google+ API
1. In the left menu, click **"APIs & Services"** → **"Library"**
2. Search for: **"Google+ API"**
3. Click on it
4. Click **"ENABLE"**
5. Wait for it to enable

#### Step 3: Configure OAuth Consent Screen
1. Go to **"APIs & Services"** → **"OAuth consent screen"**
2. Select **"External"** (unless you have Google Workspace)
3. Click **"CREATE"**

**Fill in the form:**
- **App name**: `Echoes of the Past`
- **User support email**: Your email address
- **App logo**: (Optional - skip for now)
- **Application home page**: `https://echoesofthepast.figma.site`
- **Authorized domains**: 
  - Click **"ADD DOMAIN"**
  - Add: `figma.site`
  - Add: `supabase.co`
- **Developer contact information**: Your email address

4. Click **"SAVE AND CONTINUE"**
5. On "Scopes" page, click **"SAVE AND CONTINUE"** (defaults are fine)
6. On "Test users" page, click **"SAVE AND CONTINUE"**
7. Review and click **"BACK TO DASHBOARD"**

#### Step 4: Create OAuth Credentials
1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** (at the top)
3. Select **"OAuth client ID"**
4. Choose **"Web application"**

**Configure the OAuth client:**

**Name**:
```
Echoes of the Past Web Client
```

**Authorized JavaScript origins** - Click "+ ADD URI" for each:
```
https://echoesofthepast.figma.site
```
```
https://msmjilfbigaihtixijns.supabase.co
```

**Authorized redirect URIs** - Click "+ ADD URI":
```
https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback
```

5. Click **"CREATE"**

#### Step 5: Copy Credentials
A popup will appear with your credentials:
- **Client ID**: (looks like: `123456789-abc123def456.apps.googleusercontent.com`)
- **Client Secret**: (looks like: `GOCSPX-abc123def456ghi789`)

**⚠️ IMPORTANT**: Copy both and keep them safe. You'll need them in Part 2.

---

### PART 2: Supabase Dashboard Setup

#### Step 1: Open Supabase Auth Settings
1. Go to: **https://supabase.com/dashboard/project/msmjilfbigaihtixijns/auth/providers**
2. Sign in to Supabase if needed

#### Step 2: Enable Google Provider
1. Find **"Google"** in the providers list
2. Click to expand it
3. Toggle **"Enable Sign in with Google"** to **ON**

#### Step 3: Add Google Credentials
Paste the credentials from Part 1:
- **Client ID**: (paste your Google Client ID)
- **Client Secret**: (paste your Google Client Secret)

#### Step 4: Configure URLs
1. Go to: **https://supabase.com/dashboard/project/msmjilfbigaihtixijns/auth/url-configuration**

2. Set **Site URL**:
```
https://echoesofthepast.figma.site
```

3. Add **Redirect URLs** - Click "Add URL":
```
https://echoesofthepast.figma.site/**
```

#### Step 5: Save All Changes
1. Click **"Save"** button
2. Wait 30 seconds for changes to propagate

---

## 🧪 Testing Your Setup

### Test 1: Signup with Google
1. Visit: **https://echoesofthepast.figma.site**
2. Click **"Sign Up"** button
3. Click **"Sign up with Google"** button
4. You should be redirected to Google sign-in
5. Choose your Google account
6. You should be redirected back to your site
7. You should see: **"Welcome! You have successfully signed in with Google."**
8. Your name should appear in the navigation bar

### Test 2: Login with Google
1. If logged in, log out first
2. Click **"Login"** button
3. Click **"Sign in with Google"** button
4. Follow the OAuth flow
5. You should be logged in successfully

---

## 🐛 Troubleshooting

### Error: "redirect_uri_mismatch"
**Cause**: The redirect URI in Google Console doesn't match

**Fix**:
1. Go back to Google Cloud Console
2. Navigate to Credentials
3. Edit your OAuth client
4. Make sure you have EXACTLY: `https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback`
5. No trailing slash, exact match
6. Save and wait 5 minutes

### Error: "provider is not enabled"
**Cause**: Google OAuth not enabled in Supabase

**Fix**:
1. Go to Supabase Dashboard
2. Authentication → Providers
3. Enable Google provider
4. Add Client ID and Secret
5. Save

### Error: "Access blocked: This app's request is invalid"
**Cause**: OAuth consent screen not properly configured

**Fix**:
1. Go to Google Cloud Console
2. OAuth consent screen
3. Add authorized domains: `figma.site` and `supabase.co`
4. Save changes

### Error: "popup_closed_by_user"
**Cause**: User closed the OAuth popup

**Fix**: This is normal. Tell users to complete the sign-in process.

### OAuth works but user not logged in
**Cause**: Session handling issue

**Fix**:
1. Check browser console for errors
2. Make sure you're on HTTPS (not HTTP)
3. Clear browser cache and cookies
4. Try again

---

## 📊 Quick Reference

### Your Configuration Details
```
Production URL: https://echoesofthepast.figma.site
Supabase Project: msmjilfbigaihtixijns
Supabase URL: https://msmjilfbigaihtixijns.supabase.co
OAuth Callback: https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback
```

### Direct Links
- **Google Cloud Console**: https://console.cloud.google.com/apis/credentials
- **Supabase Auth Providers**: https://supabase.com/dashboard/project/msmjilfbigaihtixijns/auth/providers
- **Supabase URL Config**: https://supabase.com/dashboard/project/msmjilfbigaihtixijns/auth/url-configuration

---

## ✅ Verification Checklist

Before testing, make sure you've completed:

- [ ] Created/selected Google Cloud project
- [ ] Enabled Google+ API
- [ ] Configured OAuth consent screen
- [ ] Added authorized domains (figma.site, supabase.co)
- [ ] Created OAuth client credentials
- [ ] Added 2 JavaScript origins
- [ ] Added 1 redirect URI
- [ ] Copied Client ID and Secret
- [ ] Enabled Google provider in Supabase
- [ ] Pasted Client ID in Supabase
- [ ] Pasted Client Secret in Supabase
- [ ] Set Site URL in Supabase
- [ ] Added redirect URL in Supabase
- [ ] Saved all changes
- [ ] Waited 5 minutes for propagation
- [ ] Tested sign up with Google
- [ ] Tested login with Google

---

## 🔒 Security Notes

1. **Never commit secrets to Git**: Client Secret should only be in Supabase dashboard
2. **Use HTTPS only**: OAuth requires HTTPS in production
3. **Validate redirect URIs**: Only add trusted domains
4. **Keep credentials secure**: Don't share Client ID/Secret publicly

---

## 📚 Additional Resources

- [Supabase Google OAuth Docs](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Google OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)
- [OAuth Consent Screen Help](https://support.google.com/cloud/answer/10311615)

---

## 💡 What's Already Done (In Code)

✅ OAuth button in signup modal
✅ OAuth button in login modal
✅ Success toast notifications
✅ Error handling
✅ Session management
✅ User data extraction
✅ Redirect URL configuration
✅ Fallback to email/password
✅ Demo mode support

**All you need to do is configure Google Cloud Console and Supabase!**

---

## 🎉 After Setup

Once configured, users can:
- Sign up with one click using Google
- Login instantly with their Google account
- No need to remember passwords
- Verified email automatically
- Seamless authentication experience

---

**Status**: Code ready ✅ | External setup required ⚠️

**Next Step**: Start with Part 1 - Google Cloud Console Setup

**Estimated Time**: 15-20 minutes

Good luck! 🚀
