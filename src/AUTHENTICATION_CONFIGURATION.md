# Authentication Configuration Guide
## Echoes of the Past - Supabase Email Verification Setup

**Last Updated**: November 4, 2025  
**Production Domain**: `https://echoesofthepast.figma.site`  
**Status**: ✅ CONFIGURED

---

## 🎯 Overview

This document explains how all authentication-related email links (verification emails, password reset links, OAuth callbacks) are configured to use the production domain instead of localhost or local development URLs.

---

## 🔧 Configuration Files

### **Primary Configuration**
**File**: `/utils/supabase/config.tsx`

This is the centralized configuration file that controls all authentication redirect URLs.

```typescript
export const PRODUCTION_DOMAIN = 'https://echoesofthepast.figma.site';
```

**Purpose**: Ensures all email verification links and password reset links sent by Supabase contain the correct production domain.

---

## 📧 Email Redirect Flows

### **1. Email Verification (New User Signup)**

#### **Flow**:
1. User creates account with email/password
2. Supabase sends verification email
3. Email contains link: `https://echoesofthepast.figma.site?token=...`
4. User clicks link and is redirected to production site
5. Supabase automatically verifies the email
6. User is logged in with verified status

#### **Configuration Location**:
- **File**: `/components/AuthContext.tsx`
- **Function**: `signup()`
- **Code**:
```typescript
await supabase.auth.signUp({
  email,
  password,
  options: {
    data: { name },
    ...getAuthOptions(), // Uses PRODUCTION_DOMAIN
  },
});
```

#### **User Experience**:
- ✅ Verification email always contains `https://echoesofthepast.figma.site`
- ✅ Works from any device (mobile, desktop)
- ✅ No localhost URLs in production emails

---

### **2. Resend Verification Email**

#### **Flow**:
1. User clicks "Resend Verification Email" button
2. Supabase sends new verification email
3. Email contains production domain link
4. Same verification process as above

#### **Configuration Location**:
- **File**: `/components/AuthContext.tsx`
- **Function**: `resendVerification()`
- **Code**:
```typescript
await supabase.auth.resend({
  type: 'signup',
  email: user.email,
  options: getResendOptions(), // Uses PRODUCTION_DOMAIN
});
```

#### **User Interface**:
- **Location**: Verification screen in Signup Modal
- **Button**: "Resend Verification Email"
- **Also Available**: Verification Banner (top of page for unverified users)

---

### **3. Password Reset Flow**

#### **Flow**:
1. User clicks "Forgot Password?"
2. Enters email address
3. Supabase sends password reset email
4. Email contains: `https://echoesofthepast.figma.site/reset-password?token=...`
5. User clicks link
6. Redirected to password reset page on production site
7. User enters new password
8. Password updated successfully

#### **Configuration Location**:
- **File**: `/components/AuthContext.tsx`
- **Function**: `resetPassword()`
- **Code**:
```typescript
await supabase.auth.resetPasswordForEmail(
  email, 
  getPasswordResetOptions() // Redirects to /reset-password
);
```

#### **Redirect Path**: 
- `/reset-password` (on production domain)
- Full URL: `https://echoesofthepast.figma.site/reset-password`

#### **User Interface**:
- **Modal**: `ForgotPasswordModal.tsx`
- **Access Point**: "Forgot Password?" link on login screen

---

### **4. Google OAuth Sign-In**

#### **Flow**:
1. User clicks "Sign up with Google" or "Continue with Google"
2. Redirected to Google authentication page
3. After successful Google login
4. Redirected back to: `https://echoesofthepast.figma.site`
5. User automatically logged in with Google account

#### **Configuration Location**:
- **File**: `/components/AuthContext.tsx`
- **Function**: `loginWithGoogle()`
- **Code**:
```typescript
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: getOAuthOptions(), // Uses PRODUCTION_DOMAIN
});
```

#### **Important Note**:
Google OAuth must be configured in Supabase Dashboard with authorized redirect URLs. See [Supabase Google Auth Setup](https://supabase.com/docs/guides/auth/social-login/auth-google)

---

## 🏗️ Architecture

### **Configuration Hierarchy**

```
/utils/supabase/config.tsx
    ↓ (exports)
PRODUCTION_DOMAIN constant
    ↓ (imported by)
/components/AuthContext.tsx
    ↓ (provides auth functions)
SignupModal.tsx
ForgotPasswordModal.tsx
VerificationBanner.tsx
Navigation.tsx (login button)
    ↓ (used by users)
All email links point to production domain
```

### **Helper Functions**

```typescript
// Get base domain
PRODUCTION_DOMAIN → 'https://echoesofthepast.figma.site'

// Get domain with path
getAuthRedirectURL('/reset-password') 
  → 'https://echoesofthepast.figma.site/reset-password'

// Get signup/verification options
getAuthOptions() → { emailRedirectTo: PRODUCTION_DOMAIN }

// Get OAuth options
getOAuthOptions() → { redirectTo: PRODUCTION_DOMAIN }

// Get password reset options
getPasswordResetOptions() 
  → { redirectTo: 'https://echoesofthepast.figma.site/reset-password' }

// Get resend verification options
getResendOptions() → { emailRedirectTo: PRODUCTION_DOMAIN }
```

---

## 🔐 Security Considerations

### **Why Hardcode Production Domain?**

1. **Consistency**: Email links always work regardless of where the request originates
2. **Security**: Prevents localhost URLs in production emails
3. **Mobile Compatibility**: Users can verify email on different devices
4. **Cross-Device Flow**: Sign up on desktop, verify on mobile

### **Alternative Approaches (Not Used)**

❌ **`window.location.origin`** - Would use localhost during development  
❌ **Environment Variables** - Harder to maintain across builds  
✅ **Hardcoded Constant** - Simple, reliable, explicit

---

## 🧪 Testing Email Flows

### **Test Scenarios**

#### **Scenario 1: New User Signup**
1. Go to `https://echoesofthepast.figma.site`
2. Click "Get Started" or "Sign Up"
3. Fill out signup form
4. Submit
5. ✅ Check email - link should contain `https://echoesofthepast.figma.site`

#### **Scenario 2: Resend Verification**
1. Sign up but don't verify
2. Log in (verification banner appears)
3. Click "Resend Verification"
4. ✅ Check email - new link should contain production domain

#### **Scenario 3: Password Reset**
1. Click "Forgot Password?"
2. Enter email
3. Submit
4. ✅ Check email - reset link should be `https://echoesofthepast.figma.site/reset-password?token=...`

#### **Scenario 4: Google OAuth**
1. Click "Sign up with Google"
2. Complete Google authentication
3. ✅ Should redirect back to `https://echoesofthepast.figma.site`
4. ✅ User should be logged in automatically

---

## 📝 Supabase Dashboard Configuration

### **Required Settings**

#### **1. Email Templates** (Supabase Dashboard → Authentication → Email Templates)

**Confirm signup template** should contain:
```
{{ .ConfirmationURL }}
```
This will automatically be replaced with:
```
https://echoesofthepast.figma.site?token=...&type=signup
```

**Reset password template** should contain:
```
{{ .ConfirmationURL }}
```
This will automatically be replaced with:
```
https://echoesofthepast.figma.site/reset-password?token=...&type=recovery
```

#### **2. Site URL** (Supabase Dashboard → Authentication → URL Configuration)

Set **Site URL** to:
```
https://echoesofthepast.figma.site
```

#### **3. Redirect URLs** (Supabase Dashboard → Authentication → URL Configuration)

Add to **Redirect URLs** list:
```
https://echoesofthepast.figma.site
https://echoesofthepast.figma.site/**
```

#### **4. Google OAuth Provider** (Optional - if using Google Sign-In)

Configure at: Supabase Dashboard → Authentication → Providers → Google

**Authorized redirect URIs** must include:
```
https://[your-project-id].supabase.co/auth/v1/callback
```

Follow full setup guide: https://supabase.com/docs/guides/auth/social-login/auth-google

---

## 🐛 Troubleshooting

### **Issue: Email links still showing localhost**

**Cause**: Supabase client might be caching old configuration

**Solution**:
1. Clear browser cache
2. Sign out and sign in again
3. Verify `PRODUCTION_DOMAIN` in `/utils/supabase/config.tsx` is correct
4. Check Supabase Dashboard Site URL is set to production domain

---

### **Issue: "Invalid redirect URL" error**

**Cause**: Production domain not added to Supabase allowed redirect URLs

**Solution**:
1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Add `https://echoesofthepast.figma.site` to Redirect URLs
3. Add wildcard: `https://echoesofthepast.figma.site/**`
4. Save changes
5. Wait 1-2 minutes for changes to propagate

---

### **Issue: Google OAuth not working**

**Cause**: Google OAuth provider not configured or redirect URL mismatch

**Solution**:
1. Check Supabase Dashboard → Authentication → Providers → Google is enabled
2. Verify Google Cloud Console has correct redirect URI
3. Ensure callback URL is: `https://[project-id].supabase.co/auth/v1/callback`
4. See detailed setup: https://supabase.com/docs/guides/auth/social-login/auth-google

---

### **Issue: Password reset link doesn't work**

**Cause**: `/reset-password` page doesn't exist or token handling missing

**Solution**:
1. Verify password reset page exists (may need to be created)
2. Page should handle `token` and `type` query parameters
3. Use Supabase `updateUser()` API to set new password
4. Example implementation needed on `/reset-password` route

---

## 📊 Implementation Status

| Feature | Status | Configuration File | Notes |
|---------|--------|-------------------|-------|
| Signup Email Verification | ✅ | `/components/AuthContext.tsx` | Uses `getAuthOptions()` |
| Resend Verification | ✅ | `/components/AuthContext.tsx` | Uses `getResendOptions()` |
| Password Reset Email | ✅ | `/components/AuthContext.tsx` | Uses `getPasswordResetOptions()` |
| Google OAuth Redirect | ✅ | `/components/AuthContext.tsx` | Uses `getOAuthOptions()` |
| Production Domain Config | ✅ | `/utils/supabase/config.tsx` | Centralized constant |

---

## 🎯 Code References

### **Files Modified**

1. **`/utils/supabase/config.tsx`** (NEW)
   - Central configuration for all auth redirects
   - Exports `PRODUCTION_DOMAIN` constant
   - Provides helper functions

2. **`/components/AuthContext.tsx`** (UPDATED)
   - Imports config from `config.tsx`
   - Uses helper functions for all auth operations
   - Handles: signup, login, OAuth, password reset, verification

3. **`/components/SignupModal.tsx`** (EXISTING)
   - Uses `signup()` from AuthContext
   - Automatically gets correct redirect URL

4. **`/components/ForgotPasswordModal.tsx`** (EXISTING)
   - Uses `resetPassword()` from AuthContext
   - Automatically gets correct redirect URL

5. **`/components/VerificationBanner.tsx`** (EXISTING)
   - Uses `resendVerification()` from AuthContext
   - Automatically gets correct redirect URL

---

## ✅ Verification Checklist

Before deploying to production, verify:

- [ ] `PRODUCTION_DOMAIN` in `/utils/supabase/config.tsx` is correct
- [ ] Supabase Site URL matches production domain
- [ ] Redirect URLs include production domain
- [ ] Email templates use `{{ .ConfirmationURL }}`
- [ ] Test signup → verify email flow works
- [ ] Test password reset flow works
- [ ] Test resend verification works
- [ ] Google OAuth configured (if using)
- [ ] All email links point to `https://echoesofthepast.figma.site`

---

## 🚀 Deployment Notes

### **When Deploying**

1. No code changes needed - configuration is already set
2. Verify Supabase Dashboard settings match documentation
3. Test all auth flows in production
4. Monitor Supabase logs for any redirect errors

### **If Domain Changes**

1. Update `PRODUCTION_DOMAIN` in `/utils/supabase/config.tsx`
2. Update Supabase Dashboard Site URL
3. Update Supabase Dashboard Redirect URLs
4. Update Google OAuth redirect URI (if using)
5. Redeploy application

---

## 📚 Additional Resources

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [Email Authentication](https://supabase.com/docs/guides/auth/auth-email)
- [Social Login (Google)](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Password Reset](https://supabase.com/docs/guides/auth/auth-password-reset)

---

## 🎉 Summary

**All authentication email links now correctly use the production domain:**
- ✅ Signup verification emails → `https://echoesofthepast.figma.site`
- ✅ Resend verification emails → `https://echoesofthepast.figma.site`
- ✅ Password reset emails → `https://echoesofthepast.figma.site/reset-password`
- ✅ Google OAuth callbacks → `https://echoesofthepast.figma.site`

**Configuration is centralized, maintainable, and production-ready!** 🚀
