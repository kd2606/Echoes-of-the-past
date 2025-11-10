# 🎯 Quick Reference Card
## Email Verification Configuration

---

## 📍 Production Domain
```
https://echoesofthepast.figma.site
```

---

## 🔧 Configuration File
**Location**: `/utils/supabase/config.tsx`

```typescript
export const PRODUCTION_DOMAIN = 
  'https://echoesofthepast.figma.site';
```

---

## 📧 Email Links Generated

### Signup Verification
```
https://echoesofthepast.figma.site
?token=XXX&type=signup
```

### Password Reset
```
https://echoesofthepast.figma.site/reset-password
?token=XXX&type=recovery
```

### OAuth Redirect
```
https://echoesofthepast.figma.site
```

---

## ✅ Supabase Dashboard Settings

### Site URL
```
https://echoesofthepast.figma.site
```

### Redirect URLs
```
https://echoesofthepast.figma.site
https://echoesofthepast.figma.site/**
```

### Email Templates
Must contain:
```
{{ .ConfirmationURL }}
```

---

## 🧪 Quick Test

1. Deploy code
2. Sign up new user
3. Check email
4. ✅ Link should be: `https://echoesofthepast.figma.site?token=...`
5. ❌ Should NOT be: `localhost`

---

## 📚 Full Documentation

- **Setup Guide**: `/SUPABASE_SETUP_CHECKLIST.md`
- **Flow Diagrams**: `/EMAIL_VERIFICATION_FLOW.md`
- **Detailed Docs**: `/AUTHENTICATION_CONFIGURATION.md`
- **Deployment Guide**: `/DEPLOYMENT_READY_SUMMARY.md`

---

## 🆘 Troubleshooting

| Issue | Fix |
|-------|-----|
| Email has localhost | Check Supabase Site URL |
| Invalid redirect | Add domain to Redirect URLs |
| Google OAuth fails | Follow OAuth setup guide |

---

**Status**: ✅ CONFIGURED  
**Ready**: 🚀 YES  
**Domain**: https://echoesofthepast.figma.site
