# Mental Hygiene - Design Guidelines

## Design Approach
**Reference-Based with Intentional Rawness**: Drawing from mental wellness apps (Calm, Finch, Reflectly) but deliberately stripping away the overly polished aesthetic. The design embraces authenticity, honesty, and emotional depth through restrained visuals and purposeful roughness.

---

## Core Design Philosophy
**"Raw and Real"**: This isn't a cheerful wellness app - it's a tool for confronting difficult emotions. The design should feel like a safe, private space with minimal distractions, honest feedback, and no false positivity.

---

## Color Palette

### Dark Mode (Primary Experience)
- **Background**: Deep charcoal/near-black (220 5% 8%)
- **Surface**: Slightly lighter charcoal (220 6% 12%)
- **Primary Text**: Off-white with slight warmth (40 10% 92%)
- **Secondary Text**: Muted gray (220 8% 65%)
- **Accent/Focus**: Muted teal for trust and calm (180 30% 55%)
- **Error/Warning States**: Desaturated orange-red (15 45% 55%)
- **Success/Positive**: Subdued sage green (140 25% 55%)

### Light Mode (Optional Alternative)
- **Background**: Warm off-white (40 15% 96%)
- **Surface**: Slightly warmer white (40 12% 98%)
- **Text inversion** of dark mode values
- **Maintain desaturated accent colors**

**Color Philosophy**: No bright, cheerful colors. Everything is intentionally desaturated to avoid false positivity while maintaining sufficient contrast for accessibility.

---

## Typography

**Primary Font**: Inter or System UI Stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI'`)
- **Reasoning**: Clean, readable, honest - not overly designed
- **Headings**: 600-700 weight, not too bold
- **Body**: 400-500 weight, generous line-height (1.6-1.7) for readability
- **Journal Text**: 400 weight, slightly larger (16-18px base)

**Font Sizes**:
- Hero/Page Titles: `text-3xl` to `text-4xl`
- Section Headers: `text-xl` to `text-2xl`
- Body/Journal: `text-base` to `text-lg`
- UI Labels: `text-sm`
- Metadata: `text-xs`

---

## Layout System

**Spacing Philosophy**: Use consistent Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24**
- Tight spacing: `gap-2`, `p-4`
- Standard: `p-6`, `gap-6`, `my-8`
- Generous: `p-12`, `py-16`, `gap-12`

**Layout Strategy**:
- **Single-column focus** for journaling and exercises
- **Max-width constraints**: `max-w-2xl` for reading content, `max-w-4xl` for app shell
- **Card-based sections** with subtle borders, not heavy shadows
- **Generous padding** within components to create breathing room

---

## Component Library

### Navigation
- **Minimal sidebar or bottom nav** (mobile-first thinking)
- Icons with labels, simple hover states
- Current page indicated by subtle accent border/background

### Journal Interface
- **Textarea with minimal chrome**: Borderless or single bottom border in focus state
- **Prompt cards**: Subtle background, left border accent
- **Step indicators**: Simple numbered circles or progress bar
- **Auto-save indicator**: Small, unobtrusive text

### Emotion Check-in
- **Emotion word chips**: Rounded tags with hover states, selected state with accent background
- **Intensity slider**: Custom styled with accent track
- **Feeling wheel/grid**: Clean icons or text-based selection

### AI Suggestion Cards
- **Differentiated background** (slightly lighter surface)
- **"Thinking Error" vs "Reframe" sections** side-by-side or stacked
- **Subtle left-border accent** to indicate AI content
- **Dismiss/Accept actions** as text buttons, not heavy UI

### Library/Archive
- **List view with cards**: Date, emotion tags, excerpt preview
- **Filter chips**: Similar to emotion tags but with clear/remove
- **Search bar**: Simple, top-aligned

### Buttons
- **Primary**: Filled accent color, medium rounded corners
- **Secondary**: Outline with accent border, transparent background
- **Text buttons**: Just text with accent color, underline on hover
- **Icon buttons**: Minimal padding, subtle hover background

### Forms
- **Inputs**: Single bottom border, focus state with accent color
- **Labels**: Above input, `text-sm`, secondary text color
- **Dark mode inputs**: Slightly lighter background than surface

---

## Interaction & Animation

**Minimal & Purposeful**:
- **Transitions**: `transition-colors duration-200` for subtle state changes
- **NO**: Elaborate animations, bounces, sparkles
- **Micro-interactions**: Slight scale on button press, fade-in for new content
- **Focus states**: Clear accent-colored rings/borders for accessibility

---

## Visual Texture & Rawness

**Achieving "Gritty"**:
- **Avoid perfect alignment**: Slight asymmetry in margins (but maintain accessibility)
- **Borders over shadows**: Use `border-l-2` or `border-t` in accent color
- **Subtle grain texture**: Optional CSS filter or background pattern at very low opacity
- **Honest copy**: UI text is direct, not cutesy ("How are you feeling?" not "Let's check in!")

---

## Images & Visual Elements

**Minimal Use**:
- **No hero images** - this is a utility app, not a landing page
- **Icons**: Use Heroicons (outline style) for navigation and UI elements
- **Optional**: Subtle abstract textures for empty states or onboarding
- **Avoid**: Stock photos, overly polished illustrations

**If images are needed**:
- Black & white or desaturated photography
- Abstract shapes/textures, not literal representations

---

## Key Screens Layout

### Dashboard/Home
- Quick emotion check-in at top
- Recent journal entries as cards
- "Start new entry" prominent CTA

### Journal Entry
- Full-screen writing experience
- Prompts appear progressively
- AI suggestions in collapsible section below

### Library/History
- Searchable, filterable list
- Tag-based navigation
- Calendar view optional

### Thinking Errors Reference
- Expandable accordion or card grid
- Each error with description and example
- Link to start exercise addressing that error

---

## Accessibility & Polish

- **Contrast ratios**: Maintain WCAG AA minimum (4.5:1 for body text)
- **Focus indicators**: Always visible, accent-colored
- **Dark mode consistency**: All inputs and surfaces maintain darkness
- **Responsive**: Mobile-first, single-column layouts, touch-friendly tap targets (min 44px)

---

**Design Principle**: Every element should serve emotional honesty and functional clarity. If it doesn't help the user reflect or process, remove it.