# Civic Luminary - CSS Class Reference

## Color Variables

### Primary Colors (Teal #006565)
```css
.text-primary-50   color: #f0fdfd
.text-primary-100  color: #d6f5f5
.text-primary-200  color: #b0ebea
.text-primary-300  color: #80e0de
.text-primary-400  color: #5dd9d3
.text-primary-500  color: #38ccc4
.text-primary-600  color: #20b8ad
.text-primary-700  color: #00a59e
.text-primary-800  color: #006565  ★ BRAND PRIMARY
.text-primary-900  color: #004949
.text-primary-950  color: #002424

.bg-primary-*      /* Same hex codes for background */
.border-primary-*  /* Same hex codes for borders */
```

### Secondary Colors (Orange #ab3500)
```css
.text-secondary-50   color: #fff5f0
.text-secondary-100  color: #ffe5d6
.text-secondary-200  color: #ffcdb0
.text-secondary-300  color: #ffae81
.text-secondary-400  color: #ff8c57
.text-secondary-500  color: #fe6a34
.text-secondary-600  color: #f35219
.text-secondary-700  color: #d93a10
.text-secondary-800  color: #ab3500  ★ BRAND SECONDARY
.text-secondary-900  color: #5d1900
.text-secondary-950  color: #390c00

.bg-secondary-*      /* Same hex codes for background */
.border-secondary-*  /* Same hex codes for borders */
```

### Tertiary Colors (Brown #8b4823)
```css
.text-tertiary-50   color: #fff9f7
.text-tertiary-100  color: #ffeee7
.text-tertiary-200  color: #ffdbcb
.text-tertiary-300  color: #ffccb5
.text-tertiary-400  color: #ffb692
.text-tertiary-500  color: #ffa06b
.text-tertiary-600  color: #ff9575
.text-tertiary-700  color: #ef7c5f
.text-tertiary-800  color: #a96039
.text-tertiary-900  color: #8b4823  ★ BRAND TERTIARY
.text-tertiary-950  color: #722d12

.bg-tertiary-*       /* Same hex codes for background */
.border-tertiary-*   /* Same hex codes for borders */
```

### Surface Colors
```css
.bg-surface                    background: #f8f9fa
.bg-surface-dim                background: #d9dadb
.bg-surface-bright             background: #f8f9fa
.bg-surface-container-lowest   background: #ffffff
.bg-surface-container-low      background: #f3f4f5
.bg-surface-container          background: #edeeef
.bg-surface-container-high     background: #e7e8e9
.bg-surface-container-highest  background: #e1e3e4
```

### Text Colors
```css
.text-on-surface           color: #191c1d  (Primary text)
.text-on-surface-variant   color: #3e4949  (Secondary text)
.border-outline            border-color: #6e7979
.border-outline-variant    border-color: #bdc9c8
```

---

## Button Styles

### .btn - Base Button Class
```css
.btn {
  padding: 1rem 1rem;
  border-radius: 0.375rem;
  font-weight: 500;
  transition-duration: 200ms;
  transition-timing-function: ease-in-out;
}

.btn:active {
  transform: scale(0.95);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### Button Variants

#### `.btn-primary` - Primary Action
```css
.btn-primary {
  background-color: #006565;  /* primary-800 */
  color: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.btn-primary:hover {
  background-color: #004949;  /* primary-900 */
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
}
```

#### `.btn-secondary` - Secondary Action
```css
.btn-secondary {
  background-color: #fe6a34;  /* secondary-500 */
  color: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.btn-secondary:hover {
  background-color: #f35219;  /* secondary-600 */
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
}
```

#### `.btn-tertiary` - Tertiary Action
```css
.btn-tertiary {
  background-color: #a96039;  /* tertiary-800 */
  color: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.btn-tertiary:hover {
  background-color: #8b4823;  /* tertiary-900 */
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
}
```

#### `.btn-outline` - Outline Button
```css
.btn-outline {
  background-color: transparent;
  color: #006565;             /* primary-800 */
  border: 2px solid #006565;
}

.btn-outline:hover {
  background-color: #f0fdfd;  /* primary-50 */
}
```

#### `.btn-danger` - Destructive Action
```css
.btn-danger {
  background-color: #dc2626;  /* red-600 */
  color: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.btn-danger:hover {
  background-color: #b91c1c;  /* red-700 */
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
}
```

#### `.btn-disabled` - Disabled State
```css
.btn-disabled {
  background-color: #edeeef;  /* surface-container */
  color: #3e4949;             /* on-surface-variant */
  cursor: not-allowed;
}
```

---

## Card Styles

### `.card` - Standard Card
```css
.card {
  background-color: white;
  border-radius: 0.375rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  border: 1px solid #edeeef;  /* surface-container */
  transition-property: box-shadow;
  transition-duration: 200ms;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);  /* shadow-elevated */
}
```

### `.card-elevated` - Elevated Card
```css
.card-elevated {
  background-color: white;
  border-radius: 0.375rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 1.5rem;
  border: 1px solid #edeeef;  /* surface-container */
}
```

### `.card-header` - Card Title
```css
.card-header {
  font-size: 1.25rem;
  font-weight: 700;
  color: #191c1d;  /* on-surface */
  margin-bottom: 1rem;
}
```

---

## Badge Styles

### `.badge` - Base Badge
```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.375rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 600;
  gap: 0.375rem;
}
```

### Badge Variants
```css
.badge-primary {
  background-color: #f0fdfd;  /* primary-50 */
  color: #006565;             /* primary-800 */
}

.badge-secondary {
  background-color: #fff5f0;  /* secondary-50 */
  color: #ab3500;             /* secondary-800 */
}

.badge-tertiary {
  background-color: #fff9f7;  /* tertiary-50 */
  color: #8b4823;             /* tertiary-900 */
}

.badge-success {
  background-color: #dcfce7;  /* green-100 */
  color: #166534;             /* green-800 */
}

.badge-error {
  background-color: #fee2e2;  /* red-100 */
  color: #991b1b;             /* red-800 */
}
```

---

## Form Input Styles

### Input, Textarea, Select
```css
input, textarea, select {
  border-radius: 0.5rem;
  border: 1px solid #6e7979;  /* outline */
  padding: 0.5rem 1rem;
  color: #191c1d;             /* on-surface */
  transition: all 200ms ease-in-out;
}

input:focus, textarea:focus, select:focus {
  outline: none;
  ring: 2px #006565;          /* primary-800 */
  ring-offset: transparent;
}

input:disabled, textarea:disabled, select:disabled {
  background-color: #edeeef;              /* surface-container */
  cursor: not-allowed;
  color: #3e4949;                        /* on-surface-variant */
}
```

---

## Shadow Utilities

### `.shadow-soft`
```css
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
```
**Use**: Cards, normal elements, subtle elevation

### `.shadow-medium`
```css
box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
```
**Use**: Hovered buttons, focused inputs, medium elevation

### `.shadow-elevated`
```css
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
```
**Use**: Dialogs, prominently elevated cards, modals

---

## Modal Styles

### `.modal-backdrop`
```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  backdrop-filter: blur(4px);
}
```

### `.modal`
```css
.modal {
  background-color: white;
  border-radius: 0.375rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-width: 42rem;
  width: 100%;
  margin: 1rem;
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid #edeeef;
}
```

### `.modal-header`
```css
.modal-header {
  padding: 1.5rem;
  border-bottom: 1px solid #edeeef;
  background-color: #f3f4f5;
}
```

### `.modal-body`
```css
.modal-body {
  padding: 1.5rem;
}
```

### `.modal-footer`
```css
.modal-footer {
  padding: 1.5rem;
  border-top: 1px solid #edeeef;
  background-color: #f3f4f5;
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}
```

---

## Alert Styles

### `.alert` - Base Alert
```css
.alert {
  padding: 0.75rem 1rem;
  border-radius: 0.375rem;
  margin-bottom: 1rem;
  border: 1px solid;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
```

### Alert Variants

#### `.alert-success`
```css
.alert-success {
  background-color: #dcfce7;  /* green-100 */
  border-color: #bbf7d0;      /* green-200 */
  color: #166534;             /* green-800 */
}
```

#### `.alert-danger`
```css
.alert-danger {
  background-color: #fee2e2;  /* red-100 */
  border-color: #fecaca;      /* red-200 */
  color: #991b1b;             /* red-800 */
}
```

#### `.alert-warning`
```css
.alert-warning {
  background-color: #fef3c7;  /* yellow-100 */
  border-color: #fde68a;      /* yellow-200 */
  color: #92400e;             /* yellow-800 */
}
```

#### `.alert-info`
```css
.alert-info {
  background-color: #f0fdfd;  /* primary-50 */
  border-color: #d6f5f5;      /* primary-100 */
  color: #006565;             /* primary-800 */
}
```

---

## Navigation Styles

### `.glass-nav` - Navbar Style
```css
.glass-nav {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  background-color: rgba(255, 255, 255, 0.8);
  border-bottom: 1px solid #edeeef;
}
```

---

## Table Styles

### Table Headers
```css
thead {
  border-bottom: 2px solid #edeeef;
  background-color: #f3f4f5;
}

thead th {
  text-align: left;
  padding: 1rem;
  font-weight: 600;
  color: #191c1d;
}
```

### Table Rows
```css
tbody tr {
  border-bottom: 1px solid #edeeef;
  transition: background-color 200ms;
}

tbody tr:hover {
  background-color: #f3f4f5;
}

tbody td {
  padding: 1rem;
  color: #191c1d;
}
```

---

## Utility Classes

### Display & Layout
```css
.flex              display: flex
.items-center      align-items: center
.justify-between   justify-content: space-between
.justify-center    justify-content: center
.gap-2             gap: 0.5rem
.gap-4             gap: 1rem
.gap-6             gap: 1.5rem
.gap-8             gap: 2rem
```

### Spacing
```css
.p-4               padding: 1rem
.p-6               padding: 1.5rem
.px-4              padding-left: 1rem; padding-right: 1rem
.py-2              padding-top: 0.5rem; padding-bottom: 0.5rem
.mb-4              margin-bottom: 1rem
.mt-2              margin-top: 0.5rem
```

### Typography
```css
.font-bold         font-weight: 700
.font-semibold     font-weight: 600
.font-medium       font-weight: 500
.text-sm           font-size: 0.875rem
.text-lg           font-size: 1.125rem
.text-xl           font-size: 1.25rem
.text-2xl          font-size: 1.5rem
.text-3xl          font-size: 1.875rem
.text-4xl          font-size: 2.25rem
.text-6xl          font-size: 3.75rem
```

### Borders & Radius
```css
.border            border: 1px solid
.border-b          border-bottom: 1px solid
.border-t          border-top: 1px solid
.rounded           border-radius: 0.25rem
.rounded-md        border-radius: 0.375rem
.rounded-lg        border-radius: 0.5rem
.rounded-full      border-radius: 9999px
```

### Width & Max-Width
```css
.w-full            width: 100%
.max-w-md          max-width: 28rem
.max-w-2xl         max-width: 42rem
.max-w-6xl         max-width: 72rem
```

### Grid
```css
.grid                         display: grid
.grid-cols-1                  grid-template-columns: minmax(0, 1fr)
.grid-cols-2                  grid-template-columns: repeat(2, minmax(0, 1fr))
.grid-cols-3                  grid-template-columns: repeat(3, minmax(0, 1fr))
.grid-cols-4                  grid-template-columns: repeat(4, minmax(0, 1fr))
.gap-6                        gap: 1.5rem
.md:grid-cols-2               /* 2 columns on md screens */
.lg:grid-cols-3               /* 3 columns on lg screens */
```

---

## Animation Classes

### `.animate-fadeIn`
```css
animation: fadeIn 0.3s ease-in-out;
```
**Use**: Page/content appears

### `.animate-slideUp`
```css
animation: slideUp 0.3s ease-out;
```
**Use**: Elements slide up on load

### `.transition`
```css
transition-property: color, background-color, border-color, etc.
transition-duration: 200ms;
transition-timing-function: ease-in-out;
```
**Use**: Smooth color/property changes

---

## Responsive Prefixes

### Breakpoints
```css
/* No prefix: Mobile-first (< 640px) */
.text-sm

/* sm: Small screens (640px+) */
.sm:text-base

/* md: Medium screens (768px+) */
.md:grid-cols-2

/* lg: Large screens (1024px+) */
.lg:grid-cols-3

/* xl: Extra large (1280px+) */
.xl:grid-cols-4
```

---

## Cursor Utilities
```css
.cursor-pointer    cursor: pointer
.cursor-not-allowed cursor: not-allowed
.cursor-default    cursor: default
```

---

## Opacity & Visibility
```css
.opacity-50        opacity: 0.5
.opacity-75        opacity: 0.75
.opacity-100       opacity: 1
.hidden            display: none
.block             display: block
.inline            display: inline
.inline-flex       display: inline-flex
```

---

## Common Class Combinations

### Center Content
```jsx
<div className="flex items-center justify-center">
  Content
</div>
```

### Space Between (Sidebar + Content)
```jsx
<div className="flex pt-20">
  <Sidebar />
  <main className="flex-1 ml-56 p-8">
    Content
  </main>
</div>
```

### Responsive Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => <Card key={item.id} />)}
</div>
```

### Status Badge Group
```jsx
<span className="badge badge-success flex items-center gap-1.5">
  <span className="material-symbols-outlined text-xs">check_circle</span>
  Completed
</span>
```

---

## Quick Lookup Table

| Element | Class | Color |
|---------|-------|-------|
| Primary Button | `.btn-primary` | #006565 |
| Secondary Button | `.btn-secondary` | #ab3500 |
| Primary Text | `.text-on-surface` | #191c1d |
| Secondary Text | `.text-on-surface-variant` | #3e4949 |
| Primary Card | `.card` | White (#fff) |
| Elevated Card | `.card-elevated` | White (#fff) |
| Success Alert | `.alert-success` | Green |
| Error Alert | `.alert-danger` | Red |
| Border Color | `.border-outline` | #6e7979 |
| Background | `.bg-surface` | #f8f9fa |
| Container BG | `.bg-surface-container` | #edeeef |

---

## Reference Quick Links

- Colors: Reference the color palette in sections above
- Buttons: 5 variants available (primary, secondary, tertiary,outline, danger)
- Cards: 2 types (standard, elevated)
- Shadows: 3 levels (soft, medium, elevated)
- Icons: Material Symbols from Google Fonts
- Font: Inter (Google Fonts)

---

*Version: 1.0*
*Last Updated: 2024*
