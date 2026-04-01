# Civic Luminary Design System

## Overview
Civic Luminary is a modern grievance redressal platform using **Material Design 3** principles with a carefully curated color palette and comprehensive component system.

---

## 🎨 Color Palette

### Primary Color: Teal (#006565)
The primary brand color, used for main actions, navigation, and key UI elements.

```
primary-50:   #f0fdfd
primary-100:  #d6f5f5
primary-200:  #b0ebea
primary-300:  #80e0de
primary-400:  #5dd9d3
primary-500:  #38ccc4
primary-600:  #20b8ad
primary-700:  #00a59e
primary-800:  #006565  (Primary Brand)
primary-900:  #004949
primary-950:  #002424
```

**Usage:**
- Primary buttons (`btn-primary`)
- Navigation elements
- Active states
- Links and highlights
- Status badges (received)

---

### Secondary Color: Orange (#ab3500)
The secondary accent color for important highlights and secondary actions.

```
secondary-50:   #fff5f0
secondary-100:  #ffe5d6
secondary-200:  #ffcdb0
secondary-300:  #ffae81
secondary-400:  #ff8c57
secondary-500:  #fe6a34
secondary-600:  #f35219
secondary-700:  #d93a10
secondary-800:  #ab3500  (Secondary Brand)
secondary-900:  #5d1900
secondary-950:  #390c00
```

**Usage:**
- Secondary buttons (`btn-secondary`)
- Secondary badges
- Warning states
- Secondary accents
- Status badges (processing)

---

### Tertiary Color: Brown (#8b4823)
The tertiary color for additional UI elements and subtle distinctions.

```
tertiary-50:   #fff9f7
tertiary-100:  #ffeee7
tertiary-200:  #ffdbcb
tertiary-300:  #ffccb5
tertiary-400:  #ffb692
tertiary-500:  #ffa06b
tertiary-600:  #ff9575
tertiary-700:  #ef7c5f
tertiary-800:  #a96039
tertiary-900:  #8b4823  (Tertiary Brand)
tertiary-950:  #722d12
```

**Usage:**
- Tertiary buttons (`btn-tertiary`)
- Tertiary badges
- Additional UI accents

---

### Surface & Text Colors
**Surface Colors:**
- `surface`: #f8f9fa (Default background)
- `surface-dim`: #d9dadb
- `surface-container`: #edeeef
- `surface-container-low`: #f3f4f5
- `surface-container-high`: #e7e8e9
- `surface-container-highest`: #e1e3e4

**Text Colors:**
- `on-surface`: #191c1d (Primary text)
- `on-surface-variant`: #3e4949 (Secondary text)
- `outline`: #6e7979 (Borders)
- `outline-variant`: #bdc9c8 (Subtle borders)

---

## 📝 Typography

**Font Family:** Inter (Google Fonts)

### Heading Styles
- **H1**: 2.625rem (42px), Font Weight 700
- **H2**: 2.125rem (34px), Font Weight 700
- **H3**: 1.75rem (28px), Font Weight 700
- **H4**: 1.5rem (24px), Font Weight 600

### Body Styles
- **Body Large**: 1rem (16px), Font Weight 400
- **Body Medium**: 0.875rem (14px), Font Weight 400
- **Body Small**: 0.75rem (12px), Font Weight 400

### Label Styles
- **Label Large**: 0.875rem (14px), Font Weight 500
- **Label Medium**: 0.75rem (12px), Font Weight 500
- **Label Small**: 0.625rem (10px), Font Weight 500

---

## 🧩 Components

### Buttons

#### Primary Button
```jsx
<button className="btn btn-primary">
  <span className="material-symbols-outlined">icon_name</span>
  Button Text
</button>
```
- Background: `-primary-800`
- Text: White
- Hover: `primary-900`
- Shadow: `shadow-elevated`

#### Secondary Button
```jsx
<button className="btn btn-secondary">
  Secondary Action
</button>
```
- Background: `secondary-500`
- Text: White
- Hover: `secondary-600`

#### Tertiary Button
```jsx
<button className="btn btn-tertiary">
  Tertiary Action
</button>
```
- Background: `tertiary-800`
- Text: White
- Hover: `tertiary-900`

#### Outline Button
```jsx
<button className="btn btn-outline">
  Outline Action
</button>
```
- Background: Transparent
- Border: `primary-800`
- Text: `primary-800`
- Hover: `primary-50` background

#### Danger Button
```jsx
<button className="btn btn-danger">
  Delete
</button>
```
- Background: Red-600
- Text: White
- Hover: Red-700

### Cards

#### Standard Card
```jsx
<div className="card">
  <h3 className="card-header">Card Title</h3>
  <p>Card content</p>
</div>
```
- Background: White
- Shadow: `shadow-soft`
- Border: `border-surface-container`
- Hover: Elevated shadow

#### Elevated Card
```jsx
<div className="card-elevated">
  <p>Card content</p>
</div>
```
- Background: White
- Shadow: `shadow-elevated`
- Border: `border-surface-container`

### Badges

#### Status Badges
```jsx
<span className="badge badge-primary">Received</span>
<span className="badge badge-secondary">Processing</span>
<span className="badge badge-success">Resolved</span>
<span className="badge badge-error">Failed</span>
```

### Input Fields

**Form Inputs:**
```jsx
<input 
  type="text" 
  placeholder="Enter text"
  className="w-full"
/>
```
- Border: `outline`
- Focus: Ring with `primary-800`
- Disabled: Gray background with reduced opacity

### Icons

**Material Symbols Icons:**
All icons use Google Material Symbols. Examples:
- `dashboard` - Dashboard
- `assignment` - Petitions/Tasks
- `check_circle` - Completed/Success
- `schedule` - In Progress
- `mail` - Email/Received
- `person` - User/Profile
- `settings` - Settings
- `logout` - Logout
- `login` - Login
- etc.

---

## 🎭 Shadows

### Shadow Elevation

**Soft Shadow** (`shadow-soft`)
```css
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
```
- Used for: Cards, hover states, subtle elevation

**Medium Shadow** (`shadow-medium`)
```css
box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
```
- Used for: Elevated cards, input focus

**Elevated Shadow** (`shadow-elevated`)
```css
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
```
- Used for: Dialogs, floating elements, prominent cards

---

## 🔄 States

### Hover States
- Buttons: Darker shade of primary color
- Cards: `shadow-elevated` elevation
- Links: `primary-800` color with underline

### Focus States
- Inputs: `ring-2 ring-primary-800`
- Buttons: `ring-2 ring-offset-2`

### Active/Selected States
- Navigation: `bg-primary-800 text-white`
- Badges: Bold with appropriate color

### Disabled States
- Buttons: `opacity-50 cursor-not-allowed`
- Inputs: `bg-surface-container cursor-not-allowed text-on-surface-variant`

---

## 📱 Layout

### Navbar
- Fixed sticky header with glass morphism effect
- Navigation with logo and user menu
- Material Symbols icons for actions

### Sidebar
- Fixed left sidebar for authenticated users
- Role-based navigation (citizen, admin, officer)
- Flex layout with icons and labels
- Active state highlighting

### Main Content
- `ml-56` margin when sidebar is visible (fixed left sidebar)
- `pt-20` padding for fixed navbar
- Max content width for readability

### Spacing
- `p-4` for card padding
- `p-6` for page padding
- `gap-2` to `gap-8` for spacing between elements

---

## 🎨 Gradients

### Hero Section Gradient
```css
background: linear-gradient(135deg, #006565 0%, #00a59e 50%, #ab3500 100%);
```

### Text Gradient
```css
background: linear-gradient(to right, #006565, #ab3500);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

---

## 🌈 Usage Examples

### Welcome Section
```jsx
<h1 className="text-4xl font-bold text-on-surface">
  Welcome, {name}!
</h1>
<p className="text-on-surface-variant">
  Manage your petitions
</p>
```

### Stats Cards
```jsx
<div className="card-elevated">
  <div className="flex items-center justify-between">
    <div>
      <div className="text-on-surface-variant font-medium">
        Total Petitions
      </div>
      <div className="text-4xl font-bold text-primary-800">
        {count}
      </div>
    </div>
    <div className="bg-primary-100 p-4 rounded-lg">
      <span className="material-symbols-outlined text-primary-800">
        assignment
      </span>
    </div>
  </div>
</div>
```

### Action Buttons
```jsx
<button className="btn btn-primary flex items-center gap-2">
  <span className="material-symbols-outlined">add_circle</span>
  Submit New Petition
</button>
```

### Status Display
```jsx
<span className={`${
  status === 'resolved' 
    ? 'bg-green-100 text-green-800'
    : status === 'in_process'
    ? 'bg-secondary-100 text-secondary-800'
    : 'bg-primary-100 text-primary-800'
} badge flex items-center gap-1.5`}>
  <span className="material-symbols-outlined text-xs">
    {statusIcon}
  </span>
  {statusLabel}
</span>
```

---

## 🔄 Animation

### Fade In
```css
animation: fadeIn 0.3s ease-in-out;
```

### Slide Up
```css
animation: slideUp 0.3s ease-out;
```

### Transitions
```css
transition: all 0.2s ease-in-out;
```

---

## 📏 Responsive Design

### Breakpoints
- Small (mobile): < 640px
- Medium (tablet): 640px - 1024px
- Large (desktop): > 1024px

### Grid Layouts
```jsx
// 1 column on mobile, 2 on tablet, 3 on desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

---

## 🎯 Best Practices

1. **Color Contrast**: Always maintain WCAG AA contrast ratios
2. **Icons**: Use Material Symbols for consistency
3. **Spacing**: Use Tailwind spacing scale (p-4, gap-6, etc.)
4. **Typography**: Use predefined heading and body styles
5. **Shadows**: Use defined shadow levels, not custom values
6. **States**: Always indicate interactive states clearly
7. **Accessibility**: Include aria labels and semantic HTML
8. **Performance**: Use CSS classes, avoid inline styles

---

## 📚 Component Checklist

- [x] Navbar with logo and user menu
- [x] Sidebar with role-based navigation
- [x] Primary, secondary, tertiary buttons
- [x] Cards (standard and elevated)
- [x] Status badges
- [x] Input form fields
- [x] Alert/Message components
- [x] Modal dialogs
- [x] Loading spinners
- [x] Navigation pagination
- [x] Tables with striping
- [x] Progress indicators

---

## 🚀 Implementation Notes

All components are built with **Tailwind CSS** using custom color variables defined in `tailwind.config.js`. Material Symbols icons are loaded from Google Fonts and can be used as `<span className="material-symbols-outlined">{iconName}</span>`.

The design system prioritizes **accessibility**, **clarity**, and **modern aesthetics** aligned with Material Design 3 principles.

---

*Last Updated: 2024*
*Design System Version: 1.0*
