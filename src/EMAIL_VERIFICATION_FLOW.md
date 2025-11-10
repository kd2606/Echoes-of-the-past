# Email Verification Flow Diagram
## Echoes of the Past - Authentication Journey

---

## 📧 Signup & Email Verification Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                     USER SIGNUP JOURNEY                         │
└─────────────────────────────────────────────────────────────────┘

Step 1: User Visits Site
┌──────────────────────┐
│  User navigates to   │
│  echoesofthepast     │──────┐
│  .figma.site         │      │
└──────────────────────┘      │
                              │
                              ▼
Step 2: Click Sign Up        
┌──────────────────────┐
│  Clicks "Get Started"│
│  or "Sign Up" button │
└──────────────────────┘
         │
         ▼
Step 3: Fill Out Form
┌──────────────────────┐
│  • Full Name         │
│  • Email Address     │
│  • Password          │
│  • Confirm Password  │
│  • Terms Checkbox    │
└──────────────────────┘
         │
         ▼
Step 4: Submit Form
┌──────────────────────────────────────┐
│  SignupModal.tsx                     │
│  ├─> calls signup() function         │
│  └─> from AuthContext.tsx            │
└──────────────────────────────────────┘
         │
         ▼
Step 5: Supabase Auth API Call
┌──────────────────────────────────────┐
│  AuthContext.tsx                     │
│                                      │
│  supabase.auth.signUp({              │
│    email: "user@example.com",        │
│    password: "••••••••",             │
│    options: {                        │
│      data: { name: "John Doe" },     │
│      emailRedirectTo:                │
│        "https://echoesofthepast      │
│         .figma.site"  ◄──────────────┼─── PRODUCTION_DOMAIN
│    }                                 │    (from config.tsx)
│  })                                  │
└──────────────────────────────────────┘
         │
         ▼
Step 6: Supabase Sends Email
┌──────────────────────────────────────┐
│  📧 Supabase Email Service           │
│                                      │
│  To: user@example.com                │
│  Subject: Confirm your signup        │
│                                      │
│  Email Body:                         │
│  "Click to verify your account:"     │
│                                      │
│  Link: https://echoesofthepast       │
│        .figma.site?token=abc123      │ ◄─── Production Domain!
│        &type=signup                  │      (NOT localhost!)
└──────────────────────────────────────┘
         │
         ▼
Step 7: User Checks Email
┌──────────────────────┐
│  📱 User's Inbox     │
│                      │
│  ✉️ New Email from   │
│     Echoes of Past   │
│                      │
│  [Verify Email] ◄────┼──── Button/Link
└──────────────────────┘
         │
         ▼
Step 8: Click Verification Link
┌──────────────────────────────────────┐
│  User clicks link (can be on any    │
│  device - phone, tablet, computer)  │
│                                      │
│  Redirects to:                       │
│  https://echoesofthepast.figma.site  │
│  ?token=abc123&type=signup           │
└──────────────────────────────────────┘
         │
         ▼
Step 9: Supabase Verifies Token
┌──────────────────────────────────────┐
│  Supabase Auth                       │
│  ├─> Validates token                 │
│  ├─> Marks email as verified         │
│  └─> Sets email_confirmed_at         │
└──────────────────────────────────────┘
         │
         ▼
Step 10: User Logged In
┌──────────────────────────────────────┐
│  ✅ Email Verified                   │
│  ✅ User authenticated               │
│  ✅ Session created                  │
│                                      │
│  User can now:                       │
│  • Access premium content            │
│  • Comment on blogs                  │
│  • Save favorite temples             │
│  • Use all features                  │
└──────────────────────────────────────┘

SUCCESS! 🎉
```

---

## 🔄 Resend Verification Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                 RESEND VERIFICATION JOURNEY                     │
└─────────────────────────────────────────────────────────────────┘

Scenario: User signed up but didn't verify email

Step 1: User Logs In (Unverified)
┌──────────────────────┐
│  Email: verified ❌  │
│  Account: Active ✅  │
└──────────────────────┘
         │
         ▼
Step 2: Verification Banner Appears
┌──────────────────────────────────────┐
│  ⚠️ Your email is not verified       │
│                                      │
│  [Resend Verification Email]         │
└──────────────────────────────────────┘
         │
         ▼
Step 3: Click Resend Button
┌──────────────────────────────────────┐
│  VerificationBanner.tsx              │
│  ├─> calls resendVerification()      │
│  └─> from AuthContext.tsx            │
└──────────────────────────────────────┘
         │
         ▼
Step 4: Supabase Resend API Call
┌──────────────────────────────────────┐
│  AuthContext.tsx                     │
│                                      │
│  supabase.auth.resend({              │
│    type: 'signup',                   │
│    email: user.email,                │
│    options: {                        │
│      emailRedirectTo:                │
│        "https://echoesofthepast      │
│         .figma.site"  ◄──────────────┼─── PRODUCTION_DOMAIN
│    }                                 │
│  })                                  │
└──────────────────────────────────────┘
         │
         ▼
Step 5: New Email Sent
┌──────────────────────────────────────┐
│  📧 NEW Verification Email           │
│                                      │
│  Link: https://echoesofthepast       │
│        .figma.site?token=xyz789      │ ◄─── Fresh token!
│        &type=signup                  │
└──────────────────────────────────────┘
         │
         ▼
Step 6: User Verifies (same as Step 8-10 above)

SUCCESS! ✅
```

---

## 🔐 Password Reset Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                   PASSWORD RESET JOURNEY                        │
└─────────────────────────────────────────────────────────────────┘

Step 1: User Forgets Password
┌──────────────────────┐
│  Login screen        │
│  ├─> Enter email     │
│  └─> Forgot password?│ ◄── User clicks this
└──────────────────────┘
         │
         ▼
Step 2: Forgot Password Modal Opens
┌──────────────────────────────────────┐
│  ForgotPasswordModal.tsx             │
│                                      │
│  "Reset Your Password"               │
│  [Email Address Input]               │
│  [Send Reset Link Button]            │
└──────────────────────────────────────┘
         │
         ▼
Step 3: User Enters Email & Submits
┌──────────────────────────────────────┐
│  ForgotPasswordModal.tsx             │
│  ├─> calls resetPassword()           │
│  └─> from AuthContext.tsx            │
└──────────────────────────────────────┘
         │
         ▼
Step 4: Supabase Password Reset API
┌──────────────────────────────────────┐
│  AuthContext.tsx                     │
│                                      │
│  supabase.auth                       │
│    .resetPasswordForEmail(           │
│      email,                          │
│      {                               │
│        redirectTo:                   │
│          "https://echoesofthepast    │
│           .figma.site/reset-password"│ ◄─── PRODUCTION_DOMAIN
│      }                               │      + /reset-password
│    )                                 │
└──────────────────────────────────────┘
         │
         ▼
Step 5: Password Reset Email Sent
┌──────────────────────────────────────┐
│  📧 Password Reset Email             │
│                                      │
│  To: user@example.com                │
│  Subject: Reset your password        │
│                                      │
│  Link: https://echoesofthepast       │
│        .figma.site/reset-password    │ ◄─── Production Domain
│        ?token=reset123               │      with /reset-password
│        &type=recovery                │      path!
└──────────────────────────────────────┘
         │
         ▼
Step 6: User Clicks Reset Link
┌──────────────────────────────────────┐
│  Redirects to:                       │
│  https://echoesofthepast.figma.site  │
│  /reset-password                     │
│  ?token=reset123&type=recovery       │
└──────────────────────────────────────┘
         │
         ▼
Step 7: User Enters New Password
┌──────────────────────────────────────┐
│  Password Reset Page                 │
│  (Would need to be created)          │
│                                      │
│  [New Password Input]                │
│  [Confirm Password Input]            │
│  [Update Password Button]            │
└──────────────────────────────────────┘
         │
         ▼
Step 8: Password Updated

SUCCESS! 🔒
```

---

## 🔗 Google OAuth Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                   GOOGLE SIGN-IN JOURNEY                        │
└─────────────────────────────────────────────────────────────────┘

Step 1: User Clicks Google Button
┌──────────────────────────────────────┐
│  Signup/Login Modal                  │
│                                      │
│  [Sign up with Google] ◄─────────────┼─── User clicks
│  (Button with Google logo)           │
└──────────────────────────────────────┘
         │
         ▼
Step 2: OAuth API Call
┌──────────────────────────────────────┐
│  AuthContext.tsx                     │
│                                      │
│  supabase.auth.signInWithOAuth({     │
│    provider: 'google',               │
│    options: {                        │
│      redirectTo:                     │
│        "https://echoesofthepast      │
│         .figma.site"  ◄──────────────┼─── PRODUCTION_DOMAIN
│    }                                 │
│  })                                  │
└──────────────────────────────────────┘
         │
         ▼
Step 3: Redirect to Google
┌──────────────────────────────────────┐
│  🔵 Google Sign-In Page              │
│                                      │
│  "Sign in with Google"               │
│  [Google Account Picker]             │
│  [Allow Access?]                     │
└──────────────────────────────────────┘
         │
         ▼
Step 4: User Authorizes
┌──────────────────────────────────────┐
│  User selects Google account         │
│  User grants permissions             │
└──────────────────────────────────────┘
         │
         ▼
Step 5: Google Redirects to Supabase
┌──────────────────────────────────────┐
│  Redirect to:                        │
│  https://[project-id].supabase.co    │
│  /auth/v1/callback                   │
│  ?code=google_auth_code              │
└──────────────────────────────────────┘
         │
         ▼
Step 6: Supabase Processes OAuth
┌──────────────────────────────────────┐
│  Supabase Auth                       │
│  ├─> Validates Google token          │
│  ├─> Creates/updates user            │
│  ├─> Marks email as verified (✅)    │
│  └─> Creates session                 │
└──────────────────────────────────────┘
         │
         ▼
Step 7: Redirect Back to App
┌──────────────────────────────────────┐
│  Final Redirect:                     │
│  https://echoesofthepast.figma.site  │ ◄─── Production Domain!
│  ?access_token=...&refresh_token=... │
└──────────────────────────────────────┘
         │
         ▼
Step 8: User Logged In

SUCCESS! 🎉
✅ Email automatically verified
✅ User data from Google (name, email, photo)
```

---

## 🔧 Configuration Summary

### **Where Production Domain is Used**

```
┌────────────────────────────────────────────────────────────┐
│  /utils/supabase/config.tsx                                │
│                                                            │
│  PRODUCTION_DOMAIN = "https://echoesofthepast.figma.site"  │
│                                                            │
│  ├─> getAuthOptions()                                      │
│  │   └─> Used in: signup()                                │
│  │                                                         │
│  ├─> getResendOptions()                                    │
│  │   └─> Used in: resendVerification()                    │
│  │                                                         │
│  ├─> getPasswordResetOptions()                            │
│  │   └─> Used in: resetPassword()                         │
│  │                                                         │
│  └─> getOAuthOptions()                                     │
│      └─> Used in: loginWithGoogle()                       │
└────────────────────────────────────────────────────────────┘
```

### **Email Links Generated**

```
✅ Signup Verification:
   https://echoesofthepast.figma.site?token=XXX&type=signup

✅ Resend Verification:
   https://echoesofthepast.figma.site?token=XXX&type=signup

✅ Password Reset:
   https://echoesofthepast.figma.site/reset-password?token=XXX&type=recovery

✅ OAuth Callback:
   https://echoesofthepast.figma.site?access_token=XXX&refresh_token=XXX
```

---

## 🎯 Key Benefits

### **Cross-Device Verification**
```
Signup on Desktop → Verify on Phone ✅
```

### **No Localhost Issues**
```
Development: localhost ❌
Production: echoesofthepast.figma.site ✅
```

### **Secure & Consistent**
```
All emails → Same domain → Better UX
```

---

**All authentication flows now point to your production domain! 🚀**
