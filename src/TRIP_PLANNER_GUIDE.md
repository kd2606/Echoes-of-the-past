# 🗺️ Trip Planner Feature Guide

## Overview

The **Heritage Trip Planner** is a comprehensive feature that allows authenticated users to create, organize, and collaborate on heritage exploration trips using only the locations featured on the "Echoes of the Past" website.

---

## ✨ Key Features

### 1. **Location Selection (Step 1)**
- Select from **all temples** in the Temples Dashboard
- Select from **all hidden gems** in the Hidden Gems section
- **No external locations allowed** - only website-listed places
- Visual checkbox interface with location previews
- Real-time selection counter
- Must create a trip name to proceed

### 2. **Itinerary Planning (Step 2)**
- **Drag-and-drop** to reorder locations
- Add **visit dates** for each location (required)
- Add **optional notes** for planning details
- Visual numbered sequence
- Remove locations as needed
- All locations must have dates to proceed

### 3. **Friend Collaboration (Step 3)**
- **Invite friends** via email
- **Share trip link** - copy to clipboard
- **Download itinerary** as text file
- **Real-time comments** - discuss plans with collaborators
- View all collaborators with edit permissions
- Trip summary with statistics

---

## 🎨 Design Philosophy

### Visual Consistency
The Trip Planner maintains the restored **temple-inspired design**:

- **Colors**: Temple saffron (`#ff8533`), temple blue (`#1e3a5f`), temple gold (`#d4af37`)
- **Typography**: Playfair Display for headings, Cinzel for buttons, Lora for body
- **Gradients**: Subtle background gradient from cream to peach
- **Animations**: Smooth motion transitions between steps
- **Cards**: Elevated surfaces with subtle shadows

### UI/UX Principles
- **Progressive Disclosure**: Multi-step wizard (3 steps)
- **Visual Feedback**: Checkmarks, badges, and progress indicators
- **Lightweight**: No heavy frameworks, pure React
- **Responsive**: Works on mobile, tablet, and desktop
- **Accessible**: Proper labels, ARIA attributes, keyboard navigation

---

## 🔐 Authentication Requirement

**Users must be logged in** to access the Trip Planner:

- **Not authenticated**: Shows login prompt with temple emoji 🗺️
- **Authenticated**: Full access to all features
- **User context**: Trip plans associated with logged-in user

---

## 🚀 User Flow

### Step-by-Step Process

```
┌─────────────────────────────────────────────────────┐
│  STEP 1: SELECT PLACES                              │
│  ─────────────────────────────────────────────────  │
│  1. Enter trip name (required)                      │
│  2. Browse all temples and hidden gems              │
│  3. Click cards to select/deselect locations        │
│  4. See selection counter update                    │
│  5. Click "Continue to Planning" when done          │
│     (Requires: name + at least 1 location)          │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│  STEP 2: PLAN ITINERARY                             │
│  ─────────────────────────────────────────────────  │
│  1. View selected locations in numbered order       │
│  2. Drag locations to reorder sequence              │
│  3. Add visit date for each location (required)     │
│  4. Add optional notes (tips, reminders, etc.)      │
│  5. Remove locations if needed                      │
│  6. Click "Continue to Collaboration" when done     │
│     (Requires: all locations have dates)            │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│  STEP 3: INVITE FRIENDS                             │
│  ─────────────────────────────────────────────────  │
│  1. View trip summary (locations, days, etc.)       │
│  2. Share trip link (copies to clipboard)           │
│  3. Download itinerary as text file                 │
│  4. Invite friends via email                        │
│  5. Add comments and discuss plans                  │
│  6. See all collaborators                           │
│  7. Click "Save Trip Plan" to finalize              │
└─────────────────────────────────────────────────────┘
```

---

## 📋 Feature Details

### Progress Steps Indicator

Visual progress bar shows:
- ✅ **Completed steps** - Green checkmark with accent color
- 🔵 **Current step** - Highlighted icon
- ⚪ **Upcoming steps** - Grayed out

Icons:
- Step 1: 📍 MapPin (Location selection)
- Step 2: 📅 Calendar (Date planning)
- Step 3: 👥 Users (Collaboration)

### Location Cards (Step 1)

Each location card displays:
- **Checkbox** - Visual selection state
- **Location name** - Temple or hidden gem name
- **Location address** - City/region
- **Type badge** - "🛕 Temple" or "💎 Hidden Gem"
- **Hover effect** - Scale animation
- **Selected state** - Accent ring and background

**Data Source**:
- Temples: `templeData` from `/components/templeData.ts`
- Hidden Gems: `hiddenGems` from `/components/hiddenGemsData.ts`

### Itinerary Cards (Step 2)

Each itinerary item shows:
- **Drag handle** - GripVertical icon for reordering
- **Number badge** - Sequential order (1, 2, 3...)
- **Location details** - Name and address
- **Date picker** - Required field
- **Notes field** - Optional planning notes
- **Remove button** - Appears on hover

**Drag-and-Drop**:
- Uses native HTML5 drag API
- Updates order state in real-time
- Renumbers items automatically

### Trip Summary (Step 3)

Statistics displayed:
- **Total Locations** - Count of selected places
- **Duration** - Days with dates assigned
- **Collaborators** - Number of invited friends

Actions available:
- 📤 **Share Trip** - Copies shareable URL
- 📥 **Download Itinerary** - Text file with full plan

### Collaboration Features

**Invite Friends**:
- Modal dialog with email input
- Add multiple collaborators
- Send invite (simulated)
- Toast notification on success

**Collaborator List**:
- Avatar with first initial
- Email address
- Permission level ("Can edit & comment")
- Remove option (X button)

**Comments Section**:
- User avatar and name
- Comment text
- Timestamp
- Add new comment with Send button
- Enter key to submit

---

## 🎯 Technical Implementation

### Component Structure

```typescript
<TripPlanner>
  ├── Header (Title, description, badge)
  ├── Progress Steps (1, 2, 3)
  ├── Step Content (AnimatePresence)
  │   ├── Step 1: Location Selection
  │   │   ├── Trip Name Input
  │   │   └── Location Grid
  │   ├── Step 2: Itinerary Planning
  │   │   └── Draggable Location Cards
  │   └── Step 3: Collaboration
  │       ├── Trip Summary
  │       ├── Collaborator Management
  │       └── Comments Section
  └── Invite Dialog (Modal)
</TripPlanner>
```

### State Management

```typescript
// Core state
const [step, setStep] = useState<1 | 2 | 3>(1);
const [tripName, setTripName] = useState('');
const [selectedLocations, setSelectedLocations] = useState<TripLocation[]>([]);
const [collaborators, setCollaborators] = useState<string[]>([]);
const [comments, setComments] = useState<TripComment[]>([]);

// UI state
const [showInviteDialog, setShowInviteDialog] = useState(false);
const [draggedItem, setDraggedItem] = useState<number | null>(null);
const [collaboratorEmail, setCollaboratorEmail] = useState('');
const [commentText, setCommentText] = useState('');
```

### Data Types

```typescript
interface TripLocation {
  id: string;              // "temple-1" or "gem-5"
  name: string;            // Location name
  location: string;        // City/region
  type: 'temple' | 'hidden-gem';
  image?: string;          // Optional image URL
  date?: string;           // Visit date (YYYY-MM-DD)
  notes?: string;          // Planning notes
  order: number;           // Sequence number
}

interface TripComment {
  id: string;              // Unique ID
  user: string;            // User name
  text: string;            // Comment content
  timestamp: Date;         // When posted
}

interface TripPlan {
  id: string;              // Unique trip ID
  name: string;            // Trip name
  locations: TripLocation[];
  collaborators: string[];
  comments: TripComment[];
  createdBy: string;       // User email
  createdAt: Date;
}
```

### Validation Rules

**Step 1 → Step 2**:
- ✅ Trip name must not be empty
- ✅ At least 1 location must be selected

**Step 2 → Step 3**:
- ✅ All locations must have dates assigned

**Save Trip**:
- ✅ No additional validation (can save without collaborators)

---

## 🎨 Styling & Theming

### Color Usage

| Element | Light Mode | Dark Mode | Class |
|---------|-----------|-----------|-------|
| Accent (Primary CTAs) | `#ff8533` | `#ff8533` | `bg-accent` |
| Primary (Step indicators) | `#1e3a5f` | `#ffa860` | `bg-primary` |
| Background | `#fefdfb` | `#0f1419` | `bg-background` |
| Cards | `#ffffff` | `#1a1f26` | `bg-card` |
| Selected ring | `#ff8533` | `#ff8533` | `ring-accent` |

### Animations

**Motion Library** (motion/react):
```typescript
// Step transitions
initial={{ opacity: 0, x: 20 }}
animate={{ opacity: 1, x: 0 }}
exit={{ opacity: 0, x: -20 }}
transition={{ duration: 0.3 }}

// Card hover
whileHover={{ scale: 1.02 }}
whileTap={{ scale: 0.98 }}

// Layout animations
layout (automatic reordering)
```

---

## 📱 Responsive Design

### Breakpoints

- **Mobile** (< 768px): Single column, stacked layout
- **Tablet** (768px - 1024px): 2-column grid for locations
- **Desktop** (> 1024px): 3-column grid for locations

### Mobile Optimizations

- Touch-friendly tap targets (min 44px)
- Simplified drag-and-drop on mobile
- Stacked form fields
- Full-width buttons
- Reduced spacing

---

## 🔮 Future Enhancements

### Planned Features

1. **Backend Integration**
   - Save trips to Supabase database
   - Load existing trips
   - Real-time collaboration sync

2. **Map Integration**
   - Show locations on map
   - Route planning
   - Distance calculations

3. **Export Options**
   - PDF itinerary
   - Google Calendar integration
   - Print-friendly view

4. **Smart Suggestions**
   - Nearby temples/gems
   - Optimal route ordering
   - Season recommendations

5. **Social Features**
   - Public trip sharing
   - Trip templates
   - Community recommendations

6. **Advanced Collaboration**
   - Real-time editing
   - Voting on locations
   - Split expenses tracking

---

## 🐛 Known Limitations

### Current Version

1. **No Persistence**: Trips are lost on page refresh
   - Solution: Implement Supabase KV storage

2. **No Real Invites**: Email invites are simulated
   - Solution: Integrate with email service

3. **No Authentication Check on Collaborators**: Anyone can be "invited"
   - Solution: Verify emails against user database

4. **Single User Session**: No multi-user real-time sync
   - Solution: WebSocket or polling for updates

5. **No Duplicate Detection**: Can invite same email multiple times (partially fixed)
   - Solution: Additional validation

---

## 🎓 Usage Examples

### Example 1: Solo Trip Planning

```
User: Priya
Trip: "Tamil Nadu Temple Circuit"

Locations:
1. Brihadeeshwara Temple - June 15, 2024
   Notes: Visit during morning puja
2. Meenakshi Temple - June 16, 2024
   Notes: Explore Thousand Pillar Hall
3. Gangaikonda Cholapuram - June 17, 2024
   Notes: UNESCO site, bring camera

Collaborators: None
Comments: "Can't wait for this trip!"
```

### Example 2: Group Heritage Tour

```
User: Rajesh
Trip: "South India Hidden Gems with Friends"

Locations:
1. Hampi (Hidden Gem) - July 1, 2024
2. Badami Caves (Hidden Gem) - July 2, 2024
3. Pattadakal (Temple) - July 3, 2024

Collaborators:
- amit@gmail.com
- sneha@gmail.com
- vikram@gmail.com

Comments:
- Rajesh: "Who's driving?"
- Amit: "I can drive day 1"
- Sneha: "Let's book hotels tonight"
```

---

## 📚 Code Reference

### Key Functions

```typescript
// Toggle location selection
toggleLocation(location) → void

// Update location details
updateLocationDate(id, date) → void
updateLocationNotes(id, notes) → void

// Drag and drop
handleDragStart(index) → void
handleDragOver(event, index) → void

// Collaboration
addCollaborator() → void
removeCollaborator(email) → void
addComment() → void

// Sharing
handleShareTrip() → void
handleDownloadItinerary() → void
```

### Important Files

- **Component**: `/components/TripPlanner.tsx`
- **Navigation**: `/components/Navigation.tsx` (added link)
- **App**: `/App.tsx` (integrated component)
- **Types**: Defined in TripPlanner.tsx
- **Styling**: Uses global CSS from `/styles/globals.css`

---

## ✅ Testing Checklist

### Functionality

- [ ] User can access Trip Planner when logged in
- [ ] User sees login prompt when not authenticated
- [ ] Trip name is required to proceed from Step 1
- [ ] At least 1 location required to proceed
- [ ] Location selection toggles correctly
- [ ] Selected count updates in real-time
- [ ] Drag and drop reorders locations
- [ ] Date picker works for all locations
- [ ] All dates required to proceed from Step 2
- [ ] Notes can be added (optional)
- [ ] Collaborators can be invited
- [ ] Comments can be posted
- [ ] Share link copies to clipboard
- [ ] Download creates text file
- [ ] Save button shows success toast

### UI/UX

- [ ] Progress indicators update correctly
- [ ] Step transitions are smooth
- [ ] Cards have hover effects
- [ ] Selected state is visible
- [ ] Form validation shows errors
- [ ] Buttons disabled when appropriate
- [ ] Responsive on mobile/tablet/desktop
- [ ] Dark mode works correctly
- [ ] Colors match temple theme

---

## 🎉 Summary

The **Trip Planner** feature provides a complete, user-friendly solution for planning heritage exploration trips:

✅ **Restricted to website locations only** (no external places)  
✅ **3-step wizard** (Select → Plan → Collaborate)  
✅ **Drag-and-drop** itinerary ordering  
✅ **Friend collaboration** with invites and comments  
✅ **Share & download** capabilities  
✅ **Beautiful temple-inspired design**  
✅ **Fully responsive** across devices  
✅ **Lightweight & performant**  

Perfect for users planning solo trips or group heritage tours! 🏛️✨
