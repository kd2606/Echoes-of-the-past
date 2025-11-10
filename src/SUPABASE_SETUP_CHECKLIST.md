# Supabase Dashboard Configuration Checklist
## Required Settings for Email Verification to Work

**Production Domain**: `https://echoesofthepast.figma.site`

---

## 🔧 Step-by-Step Configuration

### **Step 1: Site URL Configuration**

1. Go to Supabase Dashboard
2. Select your project
3. Navigate to: **Authentication → URL Configuration**
4. Set **Site URL** to:
   ```
   https://echoesofthepast.figma.site
   ```
5. Click **Save**

**Why**: This tells Supabase what domain to use for all auth-related emails.

---

### **Step 2: Redirect URLs Configuration**

1. In the same **Authentication → URL Configuration** page
2. Scroll to **Redirect URLs** section
3. Add these URLs:
   ```
   https://echoesofthepast.figma.site
   https://echoesofthepast.figma.site/**
   ```
4. Click **Save**

**Why**: Supabase validates redirect URLs for security. These must be explicitly allowed.

---

### **Step 3: Email Templates (Verification Email)**

1. Navigate to: **Authentication → Email Templates**
2. Select **Confirm signup** template
3. Verify the template contains: `{{ .ConfirmationURL }}`
4. Example template:
   ```html
   <h2>Confirm your signup</h2>
   <p>Follow this link to confirm your account:</p>
   <p><a href="{{ .ConfirmationURL }}">Confirm your email address</a></p>
   ```
5. Click **Save**

**Result**: Email will contain link like:
```
https://echoesofthepast.figma.site?token=abc123&type=signup
```

---

### **Step 4: Email Templates (Password Reset)**

1. Still in **Authentication → Email Templates**
2. Select **Reset password** template
3. Verify template contains: `{{ .ConfirmationURL }}`
4. Example template:
   ```html
   <h2>Reset your password</h2>
   <p>Follow this link to reset your password:</p>
   <p><a href="{{ .ConfirmationURL }}">Reset password</a></p>
   ```
5. Click **Save**

**Result**: Email will contain link like:
```
https://echoesofthepast.figma.site/reset-password?token=abc123&type=recovery
```

---

### **Step 5: Enable Email Provider**

1. Navigate to: **Authentication → Providers**
2. Find **Email** provider
3. Ensure it is **Enabled** (toggle should be on)
4. **Confirm email** should be enabled (users must verify email)

---

### **Step 6: Google OAuth (Optional - if using Google Sign-In)**

⚠️ **IMPORTANT**: Only follow if you want Google "Sign in with Google" to work.

**Your Specific Project Details:**
- **Project ID**: `msmjilfbigaihtixijns`
- **Supabase Callback URL**: `https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback`
- **Production Domain**: `https://echoesofthepast.figma.site`

#### **In Supabase Dashboard:**

1. Navigate to: **Authentication → Providers**
2. Find **Google** provider
3. Click **Enable** (toggle to ON)
4. Keep the settings page open

#### **In Google Cloud Console:**

1. Go to: https://console.cloud.google.com
2. Create a new project or select existing
3. Navigate to: **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth client ID**
5. Application type: **Web application**
6. Name: `Echoes of the Past`

7. **Authorized JavaScript origins** (add both):
   ```
   https://msmjilfbigaihtixijns.supabase.co
   https://echoesofthepast.figma.site
   ```

8. **Authorized redirect URIs** (critical - must be exact):
   ```
   https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback
   ```

9. Click **Create**
10. Copy the **Client ID** (ends with .apps.googleusercontent.com)
11. Copy the **Client Secret** (random string)

#### **Back to Supabase:**

1. In the Google provider settings (still open)
2. Paste **Client ID** into the "Authorized Client IDs" field
3. Paste **Client Secret** into the "Client Secret" field
4. Click **Save**
5. Wait 1-2 minutes for changes to propagate

**Code Status**: ✅ Google OAuth already fully integrated in the frontend!

**Detailed Guide**: See `/GOOGLE_OAUTH_QUICK_START.md` for step-by-step with screenshots

**Full Documentation**: https://supabase.com/docs/guides/auth/social-login/auth-google

---

## ✅ Verification Tests

### **Test 1: Email Verification Link**

1. Sign up a new user from your deployed site
2. Check the email received
3. ✅ Verify link contains: `https://echoesofthepast.figma.site`
4. ❌ Should NOT contain: `localhost` or `127.0.0.1`

### **Test 2: Password Reset Link**

1. Click "Forgot Password?" on deployed site
2. Enter email and submit
3. Check email received
4. ✅ Verify link contains: `https://echoesofthepast.figma.site/reset-password`
5. ❌ Should NOT contain: `localhost`

### **Test 3: Resend Verification**

1. Sign up but don't verify
2. Login (verification banner should appear)
3. Click "Resend Verification Email"
4. Check new email
5. ✅ Verify link contains production domain

### **Test 4: Google OAuth (if enabled)**

1. Click "Sign up with Google"
2. Complete Google authentication
3. ✅ Should redirect to: `https://echoesofthepast.figma.site`
4. ✅ User should be logged in

---

## 🚨 Common Issues & Solutions

### **Issue: Email contains localhost URL**

**Symptoms**: Verification email has `http://localhost:3000` in the link

**Cause**: Site URL not set correctly in Supabase

**Fix**:
1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Ensure Site URL is: `https://echoesofthepast.figma.site`
3. Clear browser cache and try again

---

### **Issue: "Invalid redirect URL" error**

**Symptoms**: After clicking email link, see error page

**Cause**: Production domain not in allowed Redirect URLs list

**Fix**:
1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Add `https://echoesofthepast.figma.site/**` to Redirect URLs
3. Save and wait 1-2 minutes
4. Try clicking email link again

---

### **Issue: Google login shows "provider is not enabled"**

**Symptoms**: Error when clicking "Sign up with Google"

**Cause**: Google OAuth provider not configured

**Fix**: Follow **Step 6** above completely, or disable Google sign-in button

---

### **Issue: Password reset link doesn't work**

**Symptoms**: Clicking reset link shows blank page

**Cause**: `/reset-password` page doesn't exist yet

**Status**: This page needs to be created to handle password resets. For now, password reset emails will be sent with correct domain, but the page itself needs implementation.

---

## 📋 Summary

**Required Supabase Dashboard Changes:**

| Setting | Location | Value |
|---------|----------|-------|
| Site URL | Auth → URL Config | `https://echoesofthepast.figma.site` |
| Redirect URLs | Auth → URL Config | `https://echoesofthepast.figma.site/**` |
| Email Template | Auth → Email Templates → Confirm signup | Contains `{{ .ConfirmationURL }}` |
| Email Template | Auth → Email Templates → Reset password | Contains `{{ .ConfirmationURL }}` |
| Email Provider | Auth → Providers | Enabled |
| Google Provider (optional) | Auth → Providers | Configured with Client ID/Secret |

**Code Configuration** (Already Done ✅):

- ✅ `/utils/supabase/config.tsx` - Production domain configured
- ✅ `/components/AuthContext.tsx` - Uses production domain for all auth flows
- ✅ All signup/login/reset flows updated

---

## 🎯 Final Checklist

Before going live, verify:

- [ ] Supabase Site URL is set to production domain
- [ ] Redirect URLs include production domain with wildcard
- [ ] Email templates contain `{{ .ConfirmationURL }}`
- [ ] Test signup email contains production link
- [ ] Test password reset email contains production link
- [ ] Google OAuth configured (if using)
- [ ] All tests pass on deployed site

---

**Once configured, all authentication emails will use the production domain! 🚀**