# Material Design 3 - Civic Luminary Implementation Guide

## Quick Start

### Color System Setup
All Material Design 3 colors are defined in `tailwind.config.js`. To use them:

```cs
// Primary Colors (Teal #006565)
className="text-primary-800"
className="bg-primary-50"
className="border-primary-200"

// Secondary Colors (Orange #ab3500)
className="text-secondary-800"
className="bg-secondary-100"

// Tertiary Colors (Brown #8b4823)
className="text-tertiary-900"
className="bg-tertiary-50"

// Surface / Text Colors
className="text-on-surface"
className="text-on-surface-variant"
className="bg-surface-container"
className="border-outline"
```

---

## Component Examples

### 1. Button Components

#### Primary Action Button
```jsx
<button className="btn btn-primary flex items-center gap-2 shadow-elevated">
  <span className="material-symbols-outlined">add</span>
  Create New
</button>
```

#### Secondary Action Button
```jsx
<button className="btn btn-secondary">
  Secondary Action
</button>
```

#### Danger/Destructive Button
```jsx
<button className="btn btn-danger">
  <span className="material-symbols-outlined">delete</span>
  Delete
</button>
```

#### Outline Button
```jsx
<button className="btn btn-outline">
  Cancel
</button>
```

---

### 2. Card Components

#### Standard Card with Content
```jsx
<div className="card">
  <h3 className="card-header">Card Title</h3>
  <p className="text-on-surface-variant">Card content goes here</p>
</div>
```

#### Elevated Card (Prominent)
```jsx
<div className="card-elevated">
  <div className="flex items-center justify-between">
    <div>
      <p className="text-on-surface-variant font-medium">Total Items</p>
      <p className="text-4xl font-bold text-primary-800">1,234</p>
    </div>
    <div className="bg-primary-100 p-4 rounded-lg">
      <span className="material-symbols-outlined text-primary-800" style={{fontSize: '32px'}}>
        icon_name
      </span>
    </div>
  </div>
</div>
```

---

### 3. Status Badges

```jsx
// Automatically handles colors based on status
<StatusBadge status="received" />   // Primary teal
<StatusBadge status="in_process" /> // Secondary orange
<StatusBadge status="resolved" />   // Green success
```

---

### 4. Form Inputs

#### Text Input with Icon
```jsx
<div>
  <label className="block text-sm font-medium mb-2 text-on-surface">
    Email Address
  </label>
  <div className="relative">
    <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
      mail
    </span>
    <input
      type="email"
      placeholder="your@email.com"
      className="pl-10 w-full"
    />
  </div>
</div>
```

#### Select Dropdown
```jsx
<div>
  <label className="block text-sm font-medium mb-2 text-on-surface">
    Category
  </label>
  <select className="w-full">
    <option>Select an option</option>
    <option>Option 1</option>
    <option>Option 2</option>
  </select>
</div>
```

#### Textarea
```jsx
<div>
  <label className="block text-sm font-medium mb-2 text-on-surface">
    Description
  </label>
  <textarea
    rows="4"
    placeholder="Enter description..."
    className="w-full"
  ></textarea>
</div>
```

---

### 5. Navigation Components

#### Navigation Bar
```jsx
<nav className="glass-nav fixed top-0 w-full z-50 border-b border-surface-container">
  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
    {/* Logo with icon */}
    <Link to="/" className="flex items-center gap-3 font-bold text-xl text-gradient">
      <span className="material-symbols-outlined text-primary-800">
        public
      </span>
      Civic Luminary
    </Link>
    
    {/* Navigation items */}
    <div className="flex items-center gap-6">
      <Link to="/login" className="text-on-surface hover:text-primary-800">
        Login
      </Link>
      <Link to="/register" className="btn btn-primary">
        Register
      </Link>
    </div>
  </div>
</nav>
```

#### Sidebar Navigation
```jsx
<aside className="w-56 bg-surface-container-low border-r border-surface-container p-6 min-h-screen fixed left-0 top-20">
  <div className="space-y-2">
    <Link
      to="/dashboard"
      className="flex items-center gap-3 p-3 rounded-lg font-medium bg-primary-800 text-white" // Active
    >
      <span className="material-symbols-outlined">dashboard</span>
      Dashboard
    </Link>
    
    <Link
      to="/settings"
      className="flex items-center gap-3 p-3 rounded-lg font-medium text-on-surface hover:bg-surface-container"
    >
      <span className="material-symbols-outlined">settings</span>
      Settings
    </Link>
  </div>
</aside>
```

---

### 6. Data Display Tables

```jsx
<div className="card-elevated overflow-x-auto">
  <table className="w-full">
    <thead>
      <tr className="border-b-2 border-surface-container bg-surface-container-low">
        <th className="text-left p-4 font-semibold text-on-surface">ID</th>
        <th className="text-left p-4 font-semibold text-on-surface">Name</th>
        <th className="text-left p-4 font-semibold text-on-surface">Status</th>
        <th className="text-left p-4 font-semibold text-on-surface">Action</th>
      </tr>
    </thead>
    <tbody>
      {items.map((item) => (
        <tr key={item.id} className="border-b border-surface-container hover:bg-surface-container-low">
          <td className="p-4 text-on-surface">{item.id}</td>
          <td className="p-4 text-on-surface">{item.name}</td>
          <td className="p-4">
            <span className="badge badge-primary">{item.status}</span>
          </td>
          <td className="p-4">
            <button className="btn btn-primary text-xs">Edit</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
```

---

### 7. Modal Dialog

```jsx
{isOpen && (
  <div className="modal-backdrop">
    <div className="modal">
      <div className="modal-header">
        <h2 className="text-xl font-bold text-on-surface">Dialog Title</h2>
      </div>
      
      <div className="modal-body">
        <p className="text-on-surface-variant">Dialog content goes here</p>
      </div>
      
      <div className="modal-footer">
        <button onClick={onClose} className="btn btn-outline">
          Cancel
        </button>
        <button onClick={onConfirm} className="btn btn-primary">
          Confirm
        </button>
      </div>
    </div>
  </div>
)}
```

---

### 8. Alert Messages

#### Success Alert
```jsx
<div className="alert alert-success">
  <span className="material-symbols-outlined">check_circle</span>
  Operation completed successfully!
</div>
```

#### Error Alert
```jsx
<div className="alert alert-danger flex items-center gap-2">
  <span className="material-symbols-outlined">error</span>
  An error occurred. Please try again.
</div>
```

#### Info Alert
```jsx
<div className="alert alert-info">
  <span className="material-symbols-outlined">info</span>
  This is an informational message.
</div>
```

#### Warning Alert
```jsx
<div className="alert alert-warning">
  <span className="material-symbols-outlined">warning</span>
  Please review before proceeding.
</div>
```

---

### 9. Hero Section

```jsx
<section className="bg-gradient-to-br from-primary-800 via-primary-700 to-secondary-600 text-white py-32">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h1 className="text-6xl font-bold mb-6">
      Civic Luminary
    </h1>
    <p className="text-2xl mb-4 text-primary-50 font-light">
      A Modern Grievance Redressal Platform
    </p>
    <div className="flex justify-center gap-4">
      <button className="btn btn-primary bg-white text-primary-800">
        Get Started
      </button>
      <button className="btn bg-primary-600 text-white border border-white/20">
        Sign In
      </button>
    </div>
  </div>
</section>
```

---

### 10. Loading Spinner

```jsx
// The spinner class is automatically styled
<div className="flex justify-center py-12">
  <div className="spinner"></div>
</div>
```

---

## Material Symbols Icons

### Common Icons Used in Civic Luminary

| Icon Name | Usage |
|-----------|-------|
| `dashboard` | Dashboard sections |
| `assignment` | Petitions/Tasks |
| `check_circle` | Completed/Success |
| `schedule` | In Progress/Pending |
| `mail` | Email/Received |
| `person` | Users/Profile |
| `person_add` | New Account/Register |
| `settings` | Settings/Configuration |
| `logout` | Sign Out |
| `login` | Sign In |
| `add` | Create/Add |
| `delete` | Remove/Delete |
| `edit` | Edit/Modify |
| `search` | Find/Search |
| `visibility` | Show/Visible |
| `visibility_off` | Hide/Hidden |
| `lock` | Password/Security |
| `unlock` | Unlocked |
| `error` | Error/Problem |
| `warning` | Warning/Alert |
| `info` | Information |
| `trending_up` | Growth/Increase |
| `trending_down` | Decline/Decrease |
| `analytics` | Analytics/Data |
| `pie_chart` | Statistics/Chart |
| `bar_chart` | Data/Metrics |
| `track_changes` | Track/Monitor |
| `corporate_fare` | Organization/Department |
| `hub` | Connection/Routing |
| `rocket_launch` | Launch/Start |
| `phone` | Contact/Phone |
| `close` | Close/Cancel |
| `check` | Confirm/Accept |
| `check_circle_outline` | Unchecked |
| `list` | List/Details |
| `inbox` | Empty State |
| `public` | Public/Global |
| `auto_awesome` | AI/Smart |
| `smart_toy` | AI/Automation |
| `route` | Routing/Path |
| `done_all` | All Done |
| `hourglass_empty` | Loading |

### Using Icons in Components

```jsx
// Icon only
<span className="material-symbols-outlined">icon_name</span>

// Icon with different sizes
<span className="material-symbols-outlined" style={{fontSize: '24px'}}>icon_name</span>
<span className="material-symbols-outlined text-xs">icon_name</span>
<span className="material-symbols-outlined text-xl">icon_name</span>

// Icon with color
<span className="material-symbols-outlined text-primary-800">icon_name</span>
<span className="material-symbols-outlined text-secondary-600">icon_name</span>

// Icon in button
<button className="btn btn-primary">
  <span className="material-symbols-outlined text-sm">add</span>
  Add Item
</button>
```

---

## Layout Patterns

### Two-Column Layout (Sidebar + Content)
```jsx
<div className="flex pt-20">
  <Sidebar />
  <main className="flex-1 ml-56 p-8">
    {/* Content */}
  </main>
</div>
```

### Grid Layout (Multiple Cards)
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards */}
</div>
```

### Full Width Section
```jsx
<section className="py-20 bg-surface-container-low">
  <div className="max-w-6xl mx-auto px-6">
    {/* Content */}
  </div>
</section>
```

---

## Common Patterns

### Empty State
```jsx
<div className="text-center py-12">
  <span className="material-symbols-outlined text-6xl text-on-surface-variant block mb-4">
    inbox
  </span>
  <p className="text-on-surface-variant text-lg">No items found</p>
  <p className="text-on-surface-variant">Create your first item to get started</p>
</div>
```

### Loading State
```jsx
<div className="flex justify-center py-12">
  <div className="spinner"></div>
</div>
```

### Error State
```jsx
<div className="alert alert-danger">
  <span className="material-symbols-outlined">error</span>
  <span>Error message here</span>
</div>
```

### Success Message
```jsx
<div className="alert alert-success">
  <span className="material-symbols-outlined">check_circle</span>
  <span>Action completed successfully!</span>
</div>
```

---

## Tailwind CSS Classes Reference

### Text Colors
- `text-on-surface` - Primary text
- `text-on-surface-variant` - Secondary text
- `text-primary-800` - Primary accent
- `text-secondary-800` - Secondary accent
- `text-white` - White text

### Background Colors
- `bg-surface` - Default background
- `bg-surface-container` - Container background
- `bg-surface-container-low` - Low elevation container
- `bg-surface-container-high` - High elevation container
- `bg-primary-100` - Primary light background
- `bg-secondary-100` - Secondary light background

### Borders
- `border-outline` - Primary border color
- `border-outline-variant` - Subtle border color
- `border-surface-container` - Container border

### Shadows
- `shadow-soft` - Subtle shadow
- `shadow-medium` - Medium shadow
- `shadow-elevated` - Strong shadow

### Spacing
- `p-4` - Padding
- `m-4` - Margin
- `gap-2` to `gap-8` - Gap between flex items
- `px-6` - Horizontal padding
- `py-8` - Vertical padding

### Border Radius
- `rounded-md` - Medium rounded corners
- `rounded-lg` - Large rounded corners
- `rounded-full` - Circular

---

## Accessibility Guidelines

1. **Color Contrast**: Ensure WCAG AA compliance (4.5:1 for text)
2. **Icons with Text**: Always pair icons with descriptive text for clarity
3. **Form Labels**: Always include explicit `<label>` elements
4. **Buttons**: Use semantic `<button>` or `<a>` tags appropriately
5. **Keyboard Navigation**: Ensure all interactive elements are keyboard accessible
6. **ARIA Labels**: Add `aria-label` for icon-only buttons
7. **Focus Indicators**: Always visible focus states
8. **Images**: Include alt text for all images

Example:
```jsx
<button 
  className="btn btn-primary" 
  aria-label="Submit petition form"
>
  <span className="material-symbols-outlined" aria-hidden="true">
    check
  </span>
  Submit
</button>
```

---

## Performance Tips

1. Use utility classes instead of inline styles
2. Avoid dynamic class names - use predefined variants
3. Keep components small and focused
4. Use React.memo() for frequently re-rendered components
5. Lazy load images and heavy components
6. Use CSS animations instead of JavaScript
7. Minimize whitespace in Production

---

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 14+)
- IE11: ❌ Not supported

---

## File Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatusBadge.jsx
│   │   ├── PetitionCard.jsx
│   │   └── ...
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── CitizenDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── ...
│   ├── index.css (Design System Styles)
│   └── App.jsx
├── tailwind.config.js (Color Palette)
└── ...
```

---

## Troubleshooting

### Colors not showing?
- Verify color name in `tailwind.config.js`
- Check for typos (e.g., `primary-600` vs `primary-060`)
- Run Tailwind rebuild: `npm run build:css`

### Icons not displaying?
- Ensure Google Fonts import in `index.css`
- Use correct Material Symbols icon name
- Check icon size and color classes

### Layout broken?
- Check sidebar positioning and margins
- Verify `pt-20` padding for fixed navbar
- Confirm flex/grid layouts proper setup

---

## Resources

- [Material Design 3](https://m3.material.io/)
- [Material Symbols Icons](https://fonts.google.com/icons)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

---

*Last Updated: 2024*
*Version: 1.0*
