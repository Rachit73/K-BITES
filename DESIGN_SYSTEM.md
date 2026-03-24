# k-Bites Design System

## 🎨 Brand Colors (Extracted from Logo)

### Primary Colors

#### Orange (#FF8C00)
- **RGB**: (255, 140, 0)
- **Usage**: Main brand color, buttons, headings, accents
- **Vibe**: Warm, energetic, playful, appetizing
- **Elements**: Navbar logo, section titles, CTA buttons, icons

#### Dark Brown (#3E2723)
- **RGB**: (62, 39, 35)
- **Usage**: Text, footer, secondary elements
- **Vibe**: Professional, grounded, trustworthy
- **Elements**: Footer background, body text, form labels

### Accent Colors

#### Gold (#FFD700)
- **RGB**: (255, 215, 0)
- **Usage**: Highlights, ratings, premium accents
- **Vibe**: Elegant, premium, celebratory
- **Elements**: Star ratings, floating effects, gradient overlays

#### Blue (#1976D2)
- **RGB**: (25, 118, 210)
- **Usage**: Trust elements, secondary accents (reserved)
- **Vibe**: Trustworthy, professional
- **Elements**: Form focus states, secondary buttons

### Supporting Colors

#### Light Background (#FFF8F0)
- **RGB**: (255, 248, 240)
- **Usage**: Page background, light sections
- **Vibe**: Soft, calming, warm
- **Elements**: Hero gradients, some section backgrounds

#### Light Gray (#FFFFFF)
- **RGB**: (255, 255, 255)
- **Usage**: Cards, form inputs, modals
- **Vibe**: Clean, minimal
- **Elements**: Menu cards, form fields, chatbot

#### Border Color (#FFE8D0)
- **RGB**: (255, 232, 208)
- **Usage**: Form borders, dividers, subtle accents
- **Vibe**: Subtle, warm
- **Elements**: Input borders, separator lines

---

## 📏 Typography

### Font Family
- **Primary**: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- **Fallback**: System fonts for maximum compatibility
- **Load Time**: Instant (no web fonts needed)

### Font Sizes & Weights

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| H1 (Hero Title) | 4rem | 900 | Main heading |
| H2 (Section Title) | 3rem | 900 | Section headers |
| H3 (Card Title) | 1.3rem | 700 | Card headings |
| H4 (Feature Title) | 1.3rem | 700 | Feature cards |
| Body Text | 1rem | 400 | Regular content |
| Small Text | 0.9rem | 400 | Secondary info |
| Label Text | 1rem | 600 | Form labels |
| Button Text | 1rem | 700 | Buttons |

### Line Heights
- Headings: 1.2
- Body text: 1.6
- Form inputs: 1.5

---

## 🎯 Color Palette Map

### Navigation Bar
```
Background: White with blur effect
Logo: Orange (#FF8C00)
Text: Dark (#1A1A1A)
Button: Orange gradient to #FF6F00
Hover: Orange background with lift
```

### Hero Section
```
Background: Orange gradient (#FF8C00 → #FFECDC)
Title: Orange (#FF8C00)
Subtitle: Dark Brown (#3E2723)
Buttons:
  - Primary: Orange gradient
  - Secondary: White with orange border
```

### Menu Cards
```
Background: White
Image Circle: Orange to Gold gradient
Title: Dark Brown (#3E2723)
Price Badge: Orange gradient
Hover: Lift with orange shadow
```

### Forms
```
Background: Light background with gradient
Labels: Dark Brown (#3E2723)
Inputs: White with orange/gold borders on focus
Buttons: Orange to #FF6F00 gradient
Focus Ring: Orange at 10% opacity
```

### Footer
```
Background: Dark Brown (#3E2723)
Text: White
Headings: Gold (#FFD700)
Links: White (70% opacity)
Hover: Gold color
Icons: Orange backgrounds on hover
```

### Chatbot
```
Toggle: Orange gradient with animation
Header: Orange to #FF6F00 gradient
Bot Messages: Orange/Gold at 10% opacity background
User Messages: Orange (#FF8C00)
Input: White with orange borders on focus
Button: Orange
```

---

## 🎨 Gradient Combinations

### Primary Gradient
```css
linear-gradient(135deg, #FF8C00, #FF6F00)
```
Used for: Main buttons, chatbot header, important CTAs

### Light Gradient
```css
linear-gradient(135deg, #FFF8F0, #FFECDC)
```
Used for: Section backgrounds, hero section

### Feature Card Gradient
```css
linear-gradient(135deg, rgba(255, 140, 0, 0.1), rgba(255, 215, 0, 0.1))
```
Used for: About cards, hover states

### Image Circle Gradient
```css
linear-gradient(135deg, #FF8C00, #FFD700)
```
Used for: Hero image, card icons

---

## 💫 Animation System

### Timing Function
```css
cubic-bezier(0.4, 0, 0.2, 1)
```
Duration: 300ms (default)
Creates smooth, natural-feeling animations

### Animation Types

#### Scroll Animations
- **fadeInUp**: Fade in + slide up
- **fadeInDown**: Fade in + slide down
- **fadeInLeft**: Fade in + slide left
- **fadeInRight**: Fade in + slide right
- **slideIn**: Horizontal slide entrance

#### Interactive Animations
- **Hover scale**: 1.05 - 1.15x
- **Hover translate**: -3px to -5px up
- **Shadow enhancement**: Low to high shadow
- **Color transition**: Smooth color changes

#### Continuous Animations
- **bounce**: Infinite vertical bounce (-10px)
- **float**: Smooth floating motion (-20px)
- **pulse**: Subtle scale pulse

### Duration Mapping
- Page load: 0.6-0.8s
- Scroll animations: 0.6s
- Hover effects: 0.3s
- Modal open/close: 0.3s
- Confirmations: 0.5s

---

## 📐 Spacing System

### Padding
- Sections: 5rem (80px)
- Cards: 1.5-2.5rem
- Buttons: 1rem (vertical) × 2rem (horizontal)
- Form fields: 0.75rem
- Navbar: 1rem vertical

### Margins
- Section margins: 3-5rem
- Card gaps: 1.5-2rem
- Text: Natural spacing based on line height
- Bottom spacing: 1-2rem between sections

### Border Radius
- Full circle: 50% or 999px
- Large radius: 15px
- Medium radius: 10px
- Small radius: 2px

---

## 🎬 Interactive States

### Buttons

#### Normal State
```
Background: Orange gradient
Shadow: Medium shadow
Transform: scale(1)
Cursor: pointer
```

#### Hover State
```
Background: Same gradient
Shadow: Large shadow
Transform: translateY(-5px) scale(1.02)
Cursor: pointer
```

#### Active State
```
Transform: translateY(-5px)
Shadow: Large
Opacity: 1
```

### Form Inputs

#### Normal State
```
Border: Light orange (#FFE8D0)
Background: White
Shadow: None
```

#### Focus State
```
Border: Orange (#FF8C00)
Background: White
Shadow: 0 0 0 4px rgba(255, 140, 0, 0.1)
Transform: translateY(-1px)
Outline: None
```

### Menu Cards

#### Normal State
```
Transform: scale(1)
Shadow: Light
Opacity: 1
```

#### Hover State
```
Transform: translateY(-10px)
Shadow: Large with orange tint
```

---

## 📱 Responsive Breakpoints

### Desktop (> 768px)
- Full width layouts
- Multi-column grids
- Two-column sections
- Visible navigation menu
- Optimized spacing

### Tablet (768px - 480px)
- Single column layouts
- Hamburger menu
- Stacked grids (2 columns → 1-2 columns)
- Adjusted padding/margins
- Larger touch targets

### Mobile (< 480px)
- Full-width single column
- Bottom-fixed chatbot
- Large buttons (touch-friendly)
- Reduced padding
- Simplified layouts

---

## 🎨 CSS Variables Reference

```css
:root {
  /* Colors */
  --primary-orange: #FF8C00;
  --primary-dark: #3E2723;
  --accent-blue: #1976D2;
  --accent-gold: #FFD700;
  --bg-light: #FFF8F0;
  --bg-base: #FFFFFF;
  --text-dark: #1A1A1A;
  --text-light: #666666;
  --border-color: #FFE8D0;
  
  /* Shadows */
  --shadow-md: 0 8px 24px rgba(255, 140, 0, 0.15);
  --shadow-lg: 0 16px 48px rgba(62, 39, 35, 0.2);
  
  /* Animation */
  --ease: 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 🎯 Design Principles

### 1. **Brand First**
Every color, animation, and element reflects the warm, playful, cozy nature of k-Bites

### 2. **Clarity**
Heavy contrast (dark on light, light on dark) ensures readability

### 3. **Warmth**
Orange and gold create an inviting, appetizing atmosphere

### 4. **Consistency**
Same colors, spacing, and animations throughout

### 5. **Performance**
Lightweight effects, GPU-accelerated animations, instant feedback

### 6. **Accessibility**
Good contrast ratios, large touch targets, clear focus states

### 7. **Mobile-First**
Designed for small screens first, then expanded

---

## 🎨 Logo Color Reference

| Element | Color | Hex |
|---------|-------|-----|
| Radiant background | Orange | #FF8C00 |
| Skin tone | Brown | #8B6F47 |
| Clothing pattern | Blue | #1976D2 |
| Glow/shine | Gold | #FFD700 |

All these are represented in our design system!

---

## ✨ Visual Hierarchy

### Importance Levels

#### Level 1 (Most Important)
- Hero title in large Orange
- CTA buttons in Orange gradient
- Section titles in Orange
- Category active state

#### Level 2 (Important)
- Card titles in Dark Brown
- Form labels in Dark Brown
- Body text in Dark
- Navigation items

#### Level 3 (Secondary)
- Descriptions in Light Gray
- Placeholder text in Light Gray
- Secondary labels
- Subtle accents

#### Level 4 (Least Important)
- Borders and dividers
- Background patterns
- Decorative elements

---

## 🔄 Consistency Checklist

- ✅ All buttons follow gradient style
- ✅ All cards have consistent padding
- ✅ All animations use same timing
- ✅ All text colors are from palette
- ✅ All backgrounds are from palette
- ✅ All shadows follow shadow system
- ✅ All icons are consistent in style
- ✅ All spacing follows grid system

---

## 🎁 Design Assets

- Color palette (6 primary + supporting)
- Typography system (6 size variations)
- Animation library (8+ animation types)
- Component patterns (buttons, cards, forms)
- Spacing scale (5rem base)
- Shadow system (light, medium, heavy)
- Icon library (Font Awesome 6.4.0)
- Border radius scale (999px, 20px, 15px, 10px, 2px)

---

_Design System for k-Bites 🍟 - Built for Consistency & Performance_
