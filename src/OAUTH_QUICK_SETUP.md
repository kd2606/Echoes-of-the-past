# ⚡ Google OAuth - Quick Setup (Copy/Paste)

## 🎯 Google Cloud Console

### Location: APIs & Services > Credentials > OAuth 2.0 Client ID

#### Authorized JavaScript origins (Add 2)
```
https://echoesofthepast.figma.site
```
```
https://msmjilfbigaihtixijns.supabase.co
```

#### Authorized redirect URIs (Add 1)
```
https://msmjilfbigaihtixijns.supabase.co/auth/v1/callback
```

---

## 🎯 Supabase Dashboard

### Location: Authentication > Providers > Google

1. Toggle "Enable Sign in with Google" to **ON**
2. Paste your **Client ID** from Google
3. Paste your **Client Secret** from Google
4. Click **Save**

### Location: Authentication > URL Configuration

#### Site URL
```
https://echoesofthepast.figma.site
```

#### Redirect URLs
```
https://echoesofthepast.figma.site/**
```

---

## 🔗 Quick Links

- **Google Cloud Console**: https://console.cloud.google.com/apis/credentials
- **Supabase Providers**: https://supabase.com/dashboard/project/msmjilfbigaihtixijns/auth/providers
- **Supabase URL Config**: https://supabase.com/dashboard/project/msmjilfbigaihtixijns/auth/url-configuration

---

## ✅ Checklist

- [ ] Add JavaScript origins in Google Console (2 URLs)
- [ ] Add redirect URI in Google Console (1 URL)
- [ ] Copy Client ID and Secret
- [ ] Enable Google in Supabase
- [ ] Paste Client ID in Supabase
- [ ] Paste Client Secret in Supabase
- [ ] Set Site URL in Supabase
- [ ] Add Redirect URL in Supabase
- [ ] Save everything
- [ ] Wait 5 minutes
- [ ] Test "Sign up with Google"

---

**Need detailed instructions?** See `/GOOGLE_OAUTH_COMPLETE_SETUP.md`
