# Session Persistence Implementation

## Overview

Your "Echoes of the Past" website implements **automatic session persistence** so users remain logged in after Google OAuth redirects and page reloads. This document explains how it works.

---

## 🔄 How Session Persistence Works

### 1. Initial Page Load

When a user opens the website (or is redirected from Google OAuth), the following happens:

```javascript
// AuthContext.tsx - Lines 42-56
useEffect(() => {
  const loadSession = async () => {
    try {
      // Retrieve session from browser storage
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        // User has an active session - restore their state
        await updateUserState(session.user);
      }
    } catch (error) {
      console.error('Error loading session:', error);
    } finally {
      setIsLoading(false);
    }
  };

  loadSession();
}, []);
```

**What this does:**
- Calls `supabase.auth.getSession()` to check for an existing session
- Session is stored in browser's localStorage by Supabase
- If session exists, updates the React state with user data
- Sets `isLoading` to false so UI can render

---

### 2. Real-time Auth State Listener

The app also listens for any auth state changes (login, logout, token refresh, OAuth redirect):

```javascript
// AuthContext.tsx - Lines 59-77
const { data: { subscription } } = supabase.auth.onAuthStateChange(
  async (event, session) => {
    console.log('Auth state changed:', event);
    
    if (session?.user) {
      // User logged in or session refreshed
      await updateUserState(session.user);
      
      // Show welcome message for Google OAuth
      if (event === 'SIGNED_IN' && session.user.app_metadata?.provider === 'google') {
        // Toast notification handled by Navigation component
      }
    } else {
      // User logged out or session expired
      setUser(null);
      setIsAuthenticated(false);
    }
  }
);

// Cleanup subscription on unmount
return () => {
  subscription.unsubscribe();
};
```

**What this does:**
- Listens for events: `SIGNED_IN`, `SIGNED_OUT`, `TOKEN_REFRESHED`, etc.
- Automatically updates UI when auth state changes
- Handles OAuth redirect completion (when user returns from Google)
- Cleans up listener when component unmounts

---

### 3. User State Update

When a session is detected, user data is extracted and stored:

```javascript
// AuthContext.tsx - Lines 80-93
const updateUserState = async (supabaseUser: SupabaseUser) => {
  // Extract name from Google metadata or email
  const name = supabaseUser.user_metadata?.name 
    || supabaseUser.email?.split('@')[0] 
    || 'User';
  
  const userData: User = {
    id: supabaseUser.id,
    name,
    email: supabaseUser.email || '',
    isVerified: !!supabaseUser.email_confirmed_at, // Google users are auto-verified
  };
  
  setUser(userData);
  setIsAuthenticated(true);
};
```

**What this does:**
- Creates a clean user object from Supabase data
- Checks verification status (Google users have `email_confirmed_at` set)
- Updates React state to trigger UI re-render

---

### 4. UI Conditional Rendering

The Navigation component shows different UI based on auth state:

```javascript
// Navigation.tsx
const { user, isAuthenticated, isLoading } = useAuth();

// If loading, show nothing or skeleton
if (isLoading) {
  return <div>Loading...</div>;
}

// If user is null → Show "Sign In" / "Sign Up" buttons
if (!user) {
  return (
    <>
      <Button onClick={() => setIsLoginOpen(true)}>Sign In</Button>
      <Button onClick={() => setIsSignupOpen(true)}>Sign Up</Button>
    </>
  );
}

// If user exists → Show profile dropdown
return (
  <DropdownMenu>
    <DropdownMenuTrigger>
      <Avatar>
        <AvatarFallback>{user.name[0].toUpperCase()}</AvatarFallback>
      </Avatar>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
      {user.isVerified && <Badge>Verified</Badge>}
      <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);
```

---

## 🎯 User Journey Examples

### Scenario 1: First-time Google Login

```
1. User clicks "Sign up with Google"
   └─> loginWithGoogle() called
   └─> Redirects to accounts.google.com

2. User selects Google account and grants permissions
   └─> Google redirects to: https://echoesofthepast.figma.site
   └─> URL contains auth code/token

3. Page loads (App mounts)
   └─> useEffect runs
   └─> getSession() retrieves session from URL/storage
   └─> onAuthStateChange fires with event: SIGNED_IN
   └─> updateUserState() called
   └─> user state set
   └─> UI shows logged in state

Result: ✅ User is logged in with verified badge
```

### Scenario 2: Returning User (Page Reload)

```
1. User refreshes page or returns to site
   └─> App component mounts
   └─> useEffect runs

2. getSession() called
   └─> Checks localStorage for existing session
   └─> Session token found and validated
   └─> updateUserState() called
   └─> user state restored

Result: ✅ User remains logged in (no re-authentication needed)
```

### Scenario 3: Session Expiration

```
1. User's session token expires (typically after 1 hour)
   └─> Supabase auto-refreshes token using refresh_token

2. onAuthStateChange fires with event: TOKEN_REFRESHED
   └─> updateUserState() called with new session data
   └─> user state maintained

Result: ✅ Seamless - user doesn't notice anything
```

---

## 🔐 Where Session Data is Stored

### Browser Storage (Handled by Supabase)

```
localStorage:
- supabase.auth.token → { access_token, refresh_token, expires_at, user }

SessionStorage:
- None (using localStorage for persistence)

Cookies:
- None (token-based auth, not cookie-based)
```

**Security:**
- Tokens are encrypted by Supabase
- Refresh token allows silent re-authentication
- Access token expires after 1 hour
- Refresh token expires after 7 days (configurable)

---

## 🛠️ Debugging Session Issues

### Check if Session Exists

Open browser console and run:

```javascript
// Get Supabase client
const { createClient } = await import('./utils/supabase/client.ts');
const supabase = createClient();

// Check current session
const { data, error } = await supabase.auth.getSession();
console.log('Session:', data.session);
console.log('User:', data.session?.user);
```

**Expected output if logged in:**
```json
{
  "access_token": "eyJhbG...",
  "refresh_token": "v1.Mnz...",
  "expires_at": 1699999999,
  "user": {
    "id": "uuid-here",
    "email": "user@gmail.com",
    "email_confirmed_at": "2024-11-06T...",
    "user_metadata": {
      "name": "User Name"
    }
  }
}
```

### Check Auth State Changes

```javascript
// Listen to auth changes
supabase.auth.onAuthStateChange((event, session) => {
  console.log('Event:', event);
  console.log('Session:', session);
});
```

**Events you might see:**
- `INITIAL_SESSION` - Initial page load with existing session
- `SIGNED_IN` - User just logged in
- `SIGNED_OUT` - User logged out
- `TOKEN_REFRESHED` - Token auto-refreshed
- `USER_UPDATED` - User data changed

### Verify localStorage

Open DevTools → Application → Local Storage → `https://echoesofthepast.figma.site`

Look for key starting with:
```
sb-msmjilfbigaihtixijns-auth-token
```

If this exists, session is stored. If missing, user is logged out.

---

## ❌ Common Issues & Fixes

### Issue: User logs in but UI shows "Sign In" button

**Cause:** `getSession()` or `onAuthStateChange` not firing properly

**Fix:**
1. Check browser console for errors
2. Verify AuthProvider wraps entire app
3. Clear browser cache/localStorage
4. Check if Supabase URL/keys are correct

### Issue: User logged out on page refresh

**Cause:** Session not persisting to localStorage

**Fix:**
1. Check browser settings - localStorage must be enabled
2. Verify no browser extensions blocking storage
3. Check if running in private/incognito mode (may have restrictions)
4. Ensure Supabase client initialized correctly

### Issue: "Auth state changed" logs multiple times

**Cause:** Multiple Supabase client instances or multiple subscriptions

**Fix:**
1. Ensure only one `createClient()` call (singleton pattern used)
2. Check subscription cleanup in useEffect return
3. Verify AuthProvider not mounted multiple times

---

## 📊 State Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    User Opens Website                        │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │  AuthProvider Mounts    │
              │  useEffect() runs       │
              └────────────┬────────────┘
                           │
                           ▼
         ┌─────────────────────────────────────┐
         │  getSession() called                │
         │  Checks localStorage for token      │
         └──────────┬──────────────────────────┘
                    │
         ┌──────────┴──────────┐
         │                     │
         ▼                     ▼
    Session Found         No Session
         │                     │
         │                     ▼
         │            ┌──────────────────┐
         │            │  user = null     │
         │            │  Show "Sign In"  │
         │            └──────────────────┘
         │
         ▼
┌─────────────────────────┐
│  updateUserState()      │
│  Extract user data      │
│  setUser(userData)      │
│  setIsAuthenticated()   │
└──────────┬──────────────┘
           │
           ▼
  ┌─────────────────────┐
  │  UI Re-renders      │
  │  Show user profile  │
  │  Hide auth buttons  │
  └─────────────────────┘
           │
           ▼
    ┌─────────────────────────┐
    │ onAuthStateChange()     │
    │ Keeps listening for:    │
    │ - Login/Logout events   │
    │ - Token refresh         │
    │ - Session changes       │
    └─────────────────────────┘
```

---

## ✅ Success Checklist

After Google OAuth setup, verify:

- [ ] Console shows "Auth state changed: SIGNED_IN" after login
- [ ] User name appears in navigation bar
- [ ] Refresh page → Still logged in
- [ ] Close tab and reopen → Still logged in
- [ ] No errors in console
- [ ] localStorage has `sb-...-auth-token` key
- [ ] Supabase Dashboard shows user in Authentication → Users
- [ ] User has verified badge (email_confirmed_at is set)

---

## 📚 Related Files

- `/components/AuthContext.tsx` - Main auth logic and session handling
- `/components/Navigation.tsx` - UI rendering based on auth state
- `/utils/supabase/client.ts` - Supabase client singleton
- `/utils/supabase/config.ts` - OAuth and auth configuration

---

## 🎉 Summary

Your website automatically handles session persistence through:

1. **Initial load:** `getSession()` recovers existing sessions
2. **Auth changes:** `onAuthStateChange()` reacts to login/logout
3. **Token storage:** Supabase stores tokens in localStorage
4. **Auto-refresh:** Tokens refresh before expiring
5. **UI sync:** React state updates trigger re-renders

**No additional code needed** - it just works! 🚀
