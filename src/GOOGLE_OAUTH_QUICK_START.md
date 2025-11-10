# Google OAuth Quick Start Guide

## ✅ What's Already Done

Your "Echoes of the Past" website has **Google OAuth fully integrated**. All the code is ready and working!

### Implemented Features:
- ✅ "Sign in with Google" button on Login dialog
- ✅ "Sign up with Google" button on Signup modal  
- ✅ Automatic session handling
- ✅ User profile data from Google (name, email)
- ✅ Auto-verification for Google users
- ✅ Proper redirect configuration
- ✅ Error handling with user-friendly messages
- ✅ **Session persistence on page load/reload**
- ✅ **Real-time auth state synchronization**

## 🚀 What You Need to Do (5 Steps)

### Step 1: Access Supabase Dashboard
1. Go to: https://supabase.com/dashboard
2. Sign in to your account
3. Select project: `msmjilfbigaihtixijns`

### Step 2: Enable Google Provider
1. Click **Authentication** in the left sidebar
2. Click **Providers** tab
3. Find **Google** in the list
4. Toggle it **ON** (Enable Sign in with Google)

### Step 3: Get Google Credentials
1. Go to: https://console.cloud.google.com
2. Create a new project or select existing
3. Go to **APIs & Services** → **Credentials**
4. Click **+ Create Credentials** → **OAuth client ID**
5. Choose **Web application**

### Step 4: Configure Google OAuth Client

**Name**: `Echoes of the Past`

**Authorized JavaScript origins**:
```
https://msmjilfbigaihtixijns.supabase.co
https://echoesofthepast.figma.site
```

**Authorized redirect URIs** (MOST IMPORTANT):
```
https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback
```

⚠️ **Copy these URLs exactly - no typos!**

Click **Create** and you'll get:
- Client ID (starts with numbers, ends with .apps.googleusercontent.com)
- Client Secret (random string)

### Step 5: Add Credentials to Supabase
1. Go back to your Supabase Dashboard
2. In the Google provider settings, paste:
   - **Authorized Client IDs** → your Client ID from Google
   - **Client Secret** → your Client Secret from Google
3. Click **Save**
4. Wait 1-2 minutes for changes to propagate

## ✅ Testing

1. Open your website: https://echoesofthepast.figma.site
2. Click **Login** or **Sign Up**
3. Click **Sign in with Google** button
4. Choose your Google account
5. You should be redirected back and signed in!

## ✨ Post-Setup Verification

### What Happens After Google OAuth Redirect

After you complete the Google login and get redirected back to the site, here's what the code automatically does:

#### 1. **Session Recovery on Load** 
```javascript
// In AuthContext.tsx (already implemented)
useEffect(() => {
  const loadSession = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      await updateUserState(session.user);
    }
    setIsLoading(false);
  };
  loadSession();
}, []);
```

#### 2. **Real-time Auth State Listener**
```javascript
// Listens for auth changes including OAuth redirects
supabase.auth.onAuthStateChange(async (event, session) => {
  console.log('Auth state changed:', event);
  
  if (session?.user) {
    await updateUserState(session.user);
  } else {
    setUser(null);
    setIsAuthenticated(false);
  }
});
```

#### 3. **UI Updates Automatically**
- **If user is null** → Shows "Sign In" / "Sign Up" buttons
- **If user exists** → Shows profile avatar, name, and logout option
- Verified badge appears for Google users (automatic email verification)
- No verification banner shown for verified users

### ✅ Expected Behavior After Login

**Immediately after Google redirect:**
1. Page loads at `https://echoesofthepast.figma.site`
2. `getSession()` retrieves the active session from Supabase
3. User state updates with name, email, verified status
4. Navigation bar shows user avatar and name
5. No "Sign in" button visible - you're logged in!
6. Console shows: `"Auth state changed: SIGNED_IN"`

**On page reload:**
1. Session persists (stored in browser storage)
2. `getSession()` recovers the session automatically
3. User remains logged in - **no need to login again**

### 🔍 Debugging Session Issues

If you're redirected but still see "Sign In" button:

**1. Open Browser Console (F12)**
```
Check for:
✅ "Auth state changed: SIGNED_IN" 
✅ User object logged with name and email
❌ Any error messages or 401 responses
```

**2. Check Network Tab**
```
Look for:
✅ Request to /auth/v1/callback (should return 200)
✅ Request to /auth/v1/user (should return user data)
❌ 401 Unauthorized responses
```

**3. Check Supabase Dashboard**
```
Authentication → Users
✅ Your email should appear in the users list
✅ Email confirmed: Yes
✅ Provider: google
```

**4. Common Fixes**
- Clear browser cache and cookies
- Wait 1-2 minutes after initial setup
- Try in incognito/private window
- Check that Google provider is still enabled in Supabase
- Verify redirect URL is still correct in Google Console

## 🎯 Expected User Flow

```
User clicks "Sign in with Google"
          ↓
Redirected to Google login
          ↓
User selects Google account
          ↓  
Google asks for permissions
          ↓
User clicks "Allow"
          ↓
Redirected back to your site
          ↓
Logged in with verified email! ✅
```

## 🔍 Common Issues & Solutions

### Issue: "provider is not enabled" error
**Fix**: Complete Step 2 above - enable Google provider in Supabase

### Issue: "redirect_uri_mismatch" error  
**Fix**: Make sure the redirect URI is exactly:
`https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback`

### Issue: Button does nothing
**Fix**: 
- Check browser console (F12) for errors
- Clear cookies and cache
- Make sure pop-ups are not blocked

### Issue: Redirected but not signed in
**Fix**:
- Wait a moment after setup (1-2 minutes)
- Clear browser cache
- Check Supabase Dashboard → Authentication → Users to verify user was created

## 📞 Need Help?

1. Check browser console (F12) for error messages
2. Check Supabase Dashboard logs
3. Verify all URLs match exactly (no extra spaces)
4. Make sure you clicked "Save" in both Google Console and Supabase

**Deep Dive on Session Handling**: See `/SESSION_PERSISTENCE_EXPLAINED.md` for technical details on how sessions work.

## 🎉 Success Indicators

When working correctly, you'll see:
- ✅ Google button clickable (not grayed out)
- ✅ Redirects to accounts.google.com
- ✅ Returns to your site after login
- ✅ User's name and avatar appear in nav bar
- ✅ Green "Verified" badge on user profile
- ✅ No errors in browser console

---

**Total Setup Time**: 10-15 minutes

**Difficulty**: Easy (just copy-paste URLs)

**Cost**: Free (Google OAuth is free)