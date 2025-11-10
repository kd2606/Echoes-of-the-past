# Translation Implementation Guide for Echoes of the Past

## Overview
This guide explains the complete translation/localization system for the "Echoes of the Past" website, supporting 12 Indian languages.

## Supported Languages

| Code | Language | Native Name |
|------|----------|-------------|
| en | English | English |
| hi | Hindi | हिन्दी |
| ta | Tamil | தமிழ் |
| te | Telugu | తెలుగు |
| ml | Malayalam | മലയാളം |
| gu | Gujarati | ગુજરાતી |
| pa | Punjabi | ਪੰਜਾਬੀ |
| mr | Marathi | मराठी |
| bn | Bengali | বাংলা |
| kn | Kannada | ಕನ್ನಡ |
| or | Odia | ଓଡ଼ିଆ |
| as | Assamese | অসমীয়া |

## Translation Architecture

### File Structure
```
/components/
├── translations.ts          # UI translations (buttons, labels, etc.)
├── contentTranslations.ts   # Content translations (temple data)
├── LanguageContext.tsx      # Language context provider
└── useTranslatedContent.ts  # Hook for translated content
```

### 1. UI Translations (`translations.ts`)

Contains all UI elements like buttons, navigation, labels, and system messages.

**Usage Example:**
```tsx
import { useLanguage } from './components/LanguageContext';

function MyComponent() {
  const { t } = useLanguage();
  
  return (
    <Button>{t('nav.home')}</Button>
  );
}
```

**Key Sections:**
- `nav.*` - Navigation items
- `hero.*` - Hero section
- `temples.*` - Temples dashboard
- `secrets.*` - Secret locations
- `detail.*` - Detail pages
- `stories.*` - History stories
- `artisans.*` - Marketplace
- `vr.*` - VR section
- `premium.*` - Premium features
- `footer.*` - Footer links
- `auth.*` - Authentication
- `common.*` - Common UI elements
- `settings.*` - Settings/preferences

### 2. Content Translations (`contentTranslations.ts`)

Contains dynamic content like temple names, descriptions, and features.

**Structure:**
```typescript
export const templeContentTranslations: Record<LanguageCode, Record<string, any>> = {
  en: {
    'temple.1.name': 'Konark Sun Temple',
    'temple.1.location': 'Odisha',
    'temple.1.funFact': 'The entire temple is designed as a colossal chariot...',
    'temple.1.description': 'A UNESCO World Heritage Site...',
    'temple.1.feature1.title': 'The Chariot Wheels',
    'temple.1.feature1.desc': 'Each of the 24 wheels...',
    // ... more fields
  },
  hi: {
    'temple.1.name': 'कोणार्क सूर्य मंदिर',
    // ... Hindi translations
  },
  // ... other languages
};
```

**Usage with Hook:**
```tsx
import { useTranslatedContent } from './components/useTranslatedContent';

function TempleCard({ templeId }: { templeId: number }) {
  const { getTempleField } = useTranslatedContent();
  
  const name = getTempleField(templeId, 'name');
  const location = getTempleField(templeId, 'location');
  const funFact = getTempleField(templeId, 'funFact');
  
  return (
    <Card>
      <h3>{name}</h3>
      <p>{location}</p>
      <p>{funFact}</p>
    </Card>
  );
}
```

### 3. Language Context (`LanguageContext.tsx`)

Provides language state and translation function throughout the app.

**API:**
```typescript
interface LanguageContextType {
  language: LanguageCode;              // Current language
  setLanguage: (lang: LanguageCode) => void;  // Change language
  t: (key: string) => string;          // Translate UI key
  languages: typeof languages;         // Available languages
}
```

**Features:**
- Persists language choice to localStorage
- Detects browser language on first visit
- Updates `<html lang>` attribute
- Provides fallback to English if translation missing

## Implementation Checklist

### ✅ Completed
1. Language context and provider setup
2. Basic UI translations for all 12 languages
3. Temple content translations (partial - English, Hindi, Tamil complete)
4. Translation system for temples dashboard
5. Translation system for hero section
6. Translation system for navigation
7. Temple detail page translations

### 🔄 In Progress
1. Complete temple content translations for all temples in all languages
2. Secret locations content translations
3. Blog post translations
4. Product descriptions translations
5. Error messages translations

### ❌ To Do
1. Form validation messages in all languages
2. Email templates translations
3. Meta descriptions/SEO translations
4. Alt text for images in all languages
5. Accessibility labels translations

## Translation Keys Naming Convention

### Pattern: `category.subcategory.item`

**Examples:**
- `nav.home` - Navigation item
- `hero.title` - Hero section title
- `temples.badge` - Badge text in temples section
- `detail.builtBy` - Detail page "Built By" label
- `common.loading` - Common loading text
- `settings.darkMode` - Settings option

### Content Pattern: `type.id.field`

**Examples:**
- `temple.1.name` - Temple #1 name
- `temple.1.feature1.title` - Temple #1, feature 1 title
- `temple.1.feature1.desc` - Temple #1, feature 1 description

## Adding New Translations

### Step 1: Add to translations.ts (UI)
```typescript
export const translations: Record<LanguageCode, Record<string, string>> = {
  en: {
    // ... existing keys
    'newSection.newKey': 'English Text',
  },
  hi: {
    // ... existing keys
    'newSection.newKey': 'हिंदी पाठ',
  },
  // ... add for all 12 languages
};
```

### Step 2: Use in Component
```tsx
function MyComponent() {
  const { t } = useLanguage();
  
  return <p>{t('newSection.newKey')}</p>;
}
```

### Step 3: Add Content Translations (if needed)
```typescript
export const templeContentTranslations: Record<LanguageCode, Record<string, any>> = {
  en: {
    'temple.13.name': 'New Temple Name',
    'temple.13.description': 'Description...',
  },
  // ... all languages
};
```

## Best Practices

### 1. Always Use Translation Functions
```tsx
// ❌ Bad - Hardcoded text
<button>Sign In</button>

// ✅ Good - Translated
const { t } = useLanguage();
<button>{t('auth.signIn')}</button>
```

### 2. Use Semantic Keys
```tsx
// ❌ Bad - Non-descriptive
t('btn1')

// ✅ Good - Descriptive
t('auth.signIn')
```

### 3. Handle Missing Translations Gracefully
The system automatically falls back to English if a translation is missing, then to the key itself.

```typescript
// If 'new.key' doesn't exist in current language:
t('new.key') 
// → tries Hindi translation
// → falls back to English translation
// → returns 'new.key' if not found
```

### 4. Keep Translations Consistent
Use the same translation for the same concept across the site:
- "Explore" → always use `common.explore`
- "Learn More" → always use `common.learnMore`

### 5. Consider Context
Sometimes the same English word needs different translations:
```typescript
{
  'common.read': 'Read',        // Reading a book
  'common.mark_read': 'Mark as Read',  // Mark item as read
}
```

### 6. Handle Plurals Properly
Create separate keys for singular/plural:
```typescript
{
  'temples.temple': 'temple',
  'temples.temples': 'temples',
  'temples.showing': 'Showing {count} temples',
}
```

### 7. Use Interpolation for Dynamic Content
```typescript
// In translations.ts
'temples.showing': 'Showing {count} of {total} temples'

// In component
const text = t('temples.showing')
  .replace('{count}', String(filtered.length))
  .replace('{total}', String(total.length));
```

## Testing Translations

### 1. Visual Testing
1. Switch to each language using the language selector
2. Navigate through all pages
3. Verify text displays correctly in native script
4. Check for text overflow or layout issues

### 2. Completeness Testing
```bash
# Check for missing translations
# Look for components still using hardcoded text
grep -r ">\s*[A-Z][a-z]" components/*.tsx
```

### 3. Fallback Testing
- Remove a translation key from one language
- Verify it falls back to English gracefully
- Check console for warnings (optional to add)

## Components Status

### ✅ Fully Translated
- Navigation
- Hero
- TemplesDashboard
- TempleDetailPage (with useTranslatedContent)

### 🔄 Partially Translated
- SecretLocationsDashboard (UI only)
- Explorer3D (UI only)
- HumorousHistory (UI only)
- ArtisanMarketplace (UI only)
- VRAppSection (UI only)
- Footer (UI only)

### ❌ Not Yet Translated
- SignupModal
- ForgotPasswordModal
- PremiumSection
- SchoolCollabs
- ChatBot
- Various smaller components

## Translation Expansion Plan

### Phase 1: Complete Core Content (Priority High)
- [ ] All 12 temples - full translations
- [ ] All secret locations - full translations
- [ ] All region names
- [ ] All architectural styles
- [ ] All era periods

### Phase 2: Secondary Content (Priority Medium)
- [ ] Blog posts titles and excerpts
- [ ] Product names and descriptions
- [ ] Feature descriptions
- [ ] FAQ content
- [ ] Help center articles

### Phase 3: System Messages (Priority Medium)
- [ ] Error messages
- [ ] Success messages
- [ ] Validation messages
- [ ] Loading states
- [ ] Empty states

### Phase 4: Marketing Content (Priority Low)
- [ ] Premium plan descriptions
- [ ] Feature comparisons
- [ ] Testimonials
- [ ] About page content
- [ ] Team bios

## Working with Translators

### Providing Context
When sending keys for translation, provide:
1. **Context**: Where the text appears
2. **Character limits**: If any (for buttons, labels)
3. **Tone**: Formal/informal
4. **Examples**: Screenshot of where it's used

### Translation File Format
Provide translators with this format:
```
Key: nav.home
English: Home
Context: Main navigation menu
Character limit: 20
---
Key: hero.title
English: Echoes of the Past
Context: Main page heading
Character limit: None
---
```

## RTL (Right-to-Left) Considerations

Currently, all supported languages use LTR (Left-to-Right) script. If adding RTL languages (Arabic, Urdu, Hebrew) in the future:

1. Add `dir` attribute to HTML
2. Mirror layouts using CSS logical properties
3. Flip icons and chevrons
4. Adjust text-align properties
5. Test thoroughly with RTL content

## Maintenance

### Regular Tasks
1. **Weekly**: Review new hardcoded text in PRs
2. **Monthly**: Check for missing translations
3. **Quarterly**: Review and update existing translations
4. **Yearly**: Full translation audit

### Version Control
- Tag translations with version numbers
- Track when each translation was last updated
- Note translator/reviewer for each language

## Resources

### Translation Tools
- Google Translate (for drafts only)
- Professional translation services for final versions
- Native speakers for review

### Testing Tools
- Browser language switcher
- i18n debugging tools
- Automated translation coverage reports

## Common Issues and Solutions

### Issue: Text Overflow
**Solution**: Use `line-clamp` utilities or adjust container sizes

### Issue: Missing Translations
**Solution**: Implement comprehensive fallback system (already done)

### Issue: Date/Number Formatting
**Solution**: Use `Intl.DateTimeFormat` and `Intl.NumberFormat`

### Issue: Dynamic Content
**Solution**: Use placeholders and string interpolation

### Issue: SEO in Multiple Languages
**Solution**: Implement `hreflang` tags and translated meta tags

## Future Enhancements

1. **Automatic Language Detection**: Based on IP/browser
2. **User Preferences**: Remember last used language
3. **Translation Memory**: Reuse translations across site
4. **Crowdsourced Translations**: Community contributions
5. **A/B Testing**: Test different translations
6. **Analytics**: Track which languages are most used
7. **Translation API**: For dynamic content
8. **Voice Translations**: For audio guides

## Contact & Support

For translation questions or issues:
- Check this guide first
- Review the translation files
- Test with the language switcher
- Document any bugs or missing translations

---

Last Updated: November 2024
Version: 1.0
