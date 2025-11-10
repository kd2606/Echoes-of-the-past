# Color Theme Reference for Echoes of the Past

## Overview
This document provides a comprehensive guide to the dark mode implementation and color system used throughout the "Echoes of the Past" website.

## Color System

### CSS Variables (defined in `/styles/globals.css`)

#### Light Mode
- `--background`: #fefdfb (light cream background)
- `--foreground`: #1a1410 (dark text)
- `--card`: #ffffff (white cards)
- `--primary`: #1e3a5f (temple deep blue)
- `--accent`: #ff8533 (temple saffron)
- `--temple-gold`: #d4af37 (golden accents)
- `--temple-earth`: #8b7259 (earthy brown)
- `--temple-stone`: #f5f1ed (light stone)
- `--secondary`: #fff5eb (light peach)
- `--muted`: #f5f1ed (muted background)
- `--border`: rgba(139, 114, 89, 0.2) (subtle borders)

#### Dark Mode
- `--background`: #0f1419 (dark navy background)
- `--foreground`: #e8e1d7 (light text)
- `--card`: #1a1f26 (dark cards)
- `--primary`: #ffa860 (lighter orange for visibility)
- `--accent`: #ff8533 (temple saffron - stays consistent)
- `--temple-gold`: #d4af37 (gold - stays consistent)
- `--temple-earth`: #9a8d7f (lighter brown)
- `--temple-stone`: #2a3241 (dark stone)
- `--secondary`: #2a3241 (dark secondary)
- `--muted`: #2a3241 (dark muted)
- `--border`: rgba(232, 225, 215, 0.15) (subtle light borders)

## Tailwind Class Mapping

### Background Colors
| Old Hardcoded Color | New Tailwind Class | Use Case |
|-------------------|-------------------|----------|
| `#ff8533` | `bg-accent` | Primary CTA buttons, badges, highlights |
| `#1e3a5f` | `bg-primary` | Secondary buttons, headers |
| `#ffffff` / `#white` | `bg-card` | Cards, elevated surfaces |
| `#fefdfb` | `bg-background` | Page background |
| `#fff5eb` | `bg-secondary` | Subtle backgrounds, fun fact boxes |
| `#f5f1ed` | `bg-muted` | Muted backgrounds |
| `#d4af37` | `bg-[color:var(--temple-gold)]` | Gold accents, badges |

### Text Colors
| Old Hardcoded Color | New Tailwind Class | Use Case |
|-------------------|-------------------|----------|
| `#ff8533` | `text-accent` | Highlighted text, links on hover |
| `#1e3a5f` | `text-primary` | Primary headings |
| `#1a1410` | `text-foreground` | Body text |
| `#6b5d52` | `text-muted-foreground` | Secondary text |
| `#d4af37` | `text-[color:var(--temple-gold)]` | Gold text accents |

### Gradients
| Old Hardcoded | New Tailwind Class |
|--------------|-------------------|
| `from-[#ff8533] to-[#1e3a5f]` | `from-accent to-primary` |
| `from-[#ff8533]/10 to-[#1e3a5f]/10` | `from-accent/10 to-primary/10` |
| `from-[#fff5eb] via-[#fefdfb] to-[#e6f2ff]` | `from-secondary via-background to-secondary/50` |

### Border Colors
| Old Hardcoded | New Tailwind Class |
|--------------|-------------------|
| Default borders | `border-border` |
| Gold borders | `border-[color:var(--temple-gold)]` |

### Hover States
| Old Hardcoded | New Tailwind Class |
|--------------|-------------------|
| `hover:bg-[#e67429]` | `hover:bg-accent/90` |
| `hover:bg-[#152d4a]` | `hover:bg-primary/90` |
| `hover:text-[#ff8533]` | `hover:text-accent` |
| `hover:bg-[#ff8533]/10` | `hover:bg-accent/10` |

## Component-Specific Implementations

### Navigation Component
- Logo gradient: `from-accent to-primary`
- Link hover: `hover:text-accent`
- Button backgrounds: `bg-accent hover:bg-accent/90`
- Language selector active: `bg-accent/10`

### Hero Component
- Background gradient: `from-secondary via-background to-secondary/50`
- Decorative blobs: `bg-accent` and `bg-primary`
- Badge: `bg-accent/10` with `text-accent`
- Primary CTA: `bg-accent hover:bg-accent/90 text-white`
- Secondary CTA: `border-primary text-primary hover:bg-primary hover:text-white`

### Temple Cards
- Fun fact box: `bg-secondary` (was `#fff5eb`)
- Sparkle icon: `text-accent`
- Era badge: `bg-[color:var(--temple-gold)]`
- "Dive In" button: `bg-primary hover:bg-primary/90 text-white`
- Card hover title: `group-hover:text-accent`

### 3D Explorer
- Viewer gradient: `from-primary via-accent to-[color:var(--temple-gold)]`
- Info icons: `text-accent`
- Audio indicator: `bg-card/90` with `text-accent`
- Quiz card: `from-accent/10 to-primary/10`
- Quiz button: `bg-accent hover:bg-accent/90 text-white`

### Artisan Marketplace
- Impact tracker: `from-accent/10 to-primary/10` with `border-[color:var(--temple-gold)]`
- Stats text: `text-accent`, `text-primary`, `text-[color:var(--temple-gold)]`
- Product price: `text-accent`
- Add to cart: `bg-primary hover:bg-primary/90 text-white`

### VR Section
- Badge: `bg-primary text-white`
- VR icon: `text-accent`
- Download icon: `text-accent`
- Floating cards: `bg-card`

## Implementation Status

### ✅ Fully Updated Components
- Navigation.tsx
- Hero.tsx
- TemplesDashboard.tsx
- Explorer3D.tsx
- HumorousHistory.tsx
- ArtisanMarketplace.tsx (partially)
- VRAppSection.tsx (partially)

### 🔄 Components Needing Further Updates
- PremiumSection.tsx
- SecretLocationsDashboard.tsx
- TempleDetailPage.tsx
- SecretLocationDetail.tsx
- Footer.tsx
- ChatBot.tsx
- SignupModal.tsx
- ForgotPasswordModal.tsx
- MapView.tsx
- SchoolCollabs.tsx

## How to Apply Dark Mode Classes

### Step 1: Identify Hardcoded Colors
Search for patterns like:
- `bg-[#ff8533]`
- `text-[#1e3a5f]`
- `hover:bg-[#e67429]`
- `from-[#ff8533]`

### Step 2: Replace with Theme Variables
Use the mapping tables above to replace hardcoded values.

### Step 3: Test Both Modes
1. Check light mode for proper contrast and colors
2. Toggle to dark mode using the theme switcher
3. Verify all text is readable
4. Ensure interactive elements are visible
5. Check that gradients look good in both modes

## Common Patterns

### Button with Accent Background
```tsx
// Old
<Button className="bg-[#ff8533] hover:bg-[#e67429]">

// New
<Button className="bg-accent hover:bg-accent/90 text-white">
```

### Card with Gradient Background
```tsx
// Old
<Card className="bg-gradient-to-br from-[#ff8533]/10 to-[#1e3a5f]/10">

// New
<Card className="bg-gradient-to-br from-accent/10 to-primary/10">
```

### Hover Text Color
```tsx
// Old
<a className="text-foreground hover:text-[#ff8533]">

// New
<a className="text-foreground hover:text-accent">
```

### Badge with Special Color
```tsx
// Old
<Badge className="bg-[#d4af37] text-white">

// New
<Badge className="bg-[color:var(--temple-gold)] text-white">
```

## Benefits of This System

1. **Automatic Dark Mode**: Colors adapt automatically when `.dark` class is added to `<html>`
2. **Consistent Theming**: All components use the same color tokens
3. **Easy Maintenance**: Change colors in one place (`globals.css`)
4. **Accessible**: Dark mode colors chosen for proper contrast
5. **Professional**: Smooth transitions between modes

## Next Steps

1. Complete updating remaining components listed above
2. Test all interactive elements in both modes
3. Verify accessibility with contrast checkers
4. Add smooth transition animations if needed
5. Document any custom color overrides

## Notes

- Always use `text-white` explicitly for buttons with accent/primary backgrounds to ensure readability
- For custom temple colors (gold), use `bg-[color:var(--temple-gold)]` syntax
- Opacity modifiers work great: `/10`, `/20`, `/50`, `/90`
- Test on actual devices in both modes before deploying
