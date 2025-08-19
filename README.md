# Solo - Enhanced with Accessibility & Dark Mode

Solo is a minimal theme for [Ghost](https://github.com/TryGhost/Ghost) focused on showcasing the work of an individual writer or creator. This enhanced version includes comprehensive accessibility features and a beautiful dark mode implementation.

**Demo: https://solo.ghost.io**

## ✨ New Features

### 🌙 Dark Mode
- **User-controlled theme switching** with a beautiful toggle button in the header
- **System preference detection** - automatically matches user's OS theme preference
- **Persistent theme storage** - remembers user's choice across sessions
- **Smooth transitions** between light and dark modes
- **WCAG AA compliant** color contrast ratios in both themes

### ♿ Accessibility Features (WCAG 2.1 AA Compliant)
- **Skip to main content** link for keyboard users
- **Enhanced focus indicators** with visible outlines and focus rings
- **Keyboard navigation** support for all interactive elements
- **Screen reader announcements** for theme changes and dynamic content
- **Semantic HTML structure** with proper ARIA labels and roles
- **High contrast mode** support
- **Reduced motion** support for users with vestibular disorders
- **Proper heading hierarchy** and document structure
- **Alt text enhancement** for images
- **Live regions** for dynamic content updates

### 🎨 Enhanced Design
- **Improved color palette** with better contrast ratios
- **Smooth hover effects** and transitions
- **Better visual hierarchy** with consistent spacing
- **Responsive design** improvements
- **Performance optimizations** with lazy loading

## 🚀 Quick Start

1. [Download this theme](https://github.com/TryGhost/Solo/archive/main.zip)
2. Log into Ghost, and go to the `Design` settings area to upload the zip file
3. The dark mode toggle will automatically appear in your header

## 🛠️ Development

Edition styles are compiled using Gulp/PostCSS to polyfill future CSS spec. You'll need [Node](https://nodejs.org/), [Yarn](https://yarnpkg.com/) and [Gulp](https://gulpjs.com) installed globally. After that, from the theme's root directory:

```bash
# Install
yarn

# Run build & watch for changes
yarn dev
```

Now you can edit `/assets/css/` files, which will be compiled to `/assets/built/` automatically.

The `zip` Gulp task packages the theme files into `dist/solo.zip`, which you can then upload to your site.

```bash
yarn zip
```

## ♿ Accessibility Features in Detail

### Keyboard Navigation
- **Tab navigation** through all interactive elements
- **Enter key** activation for cards and menu items
- **Space bar** support for buttons
- **Arrow key** navigation where appropriate
- **Escape key** to close modals and menus

### Screen Reader Support
- **Skip link** for quick navigation to main content
- **ARIA labels** and descriptions for all interactive elements
- **Live regions** for dynamic content updates
- **Theme change announcements** when switching modes
- **Proper heading structure** for content navigation

### Visual Accessibility
- **High contrast** color combinations (4.5:1 ratio minimum)
- **Focus indicators** that are visible and distinctive
- **Reduced motion** support for animations
- **Large touch targets** for mobile users
- **Consistent visual hierarchy**

### Semantic HTML
- **Proper document structure** with main, nav, header, footer
- **Landmark roles** for navigation and content areas
- **Descriptive link text** and button labels
- **Form labels** and error messages
- **Table headers** and data relationships

## 🌙 Dark Mode Implementation

### Features
- **Automatic detection** of system theme preference
- **Manual toggle** with persistent storage
- **Smooth transitions** between themes
- **Consistent color palette** across all components
- **Accessible contrast ratios** in both modes

### Color Scheme
**Light Mode:**
- Background: `#ffffff`
- Surface: `#f8f9fa`
- Primary text: `#1a1a1a`
- Secondary text: `rgba(0, 0, 0, 0.6)`
- Primary: `#0066cc`
- Border: `rgba(0, 0, 0, 0.12)`

**Dark Mode:**
- Background: `#121212`
- Surface: `#1e1e1e`
- Primary text: `#ffffff`
- Secondary text: `rgba(255, 255, 255, 0.8)`
- Primary: `#4dabf7`
- Border: `rgba(255, 255, 255, 0.2)`

## 📱 Responsive Design

The theme is fully responsive and includes:
- **Mobile-first** design approach
- **Touch-friendly** interface elements
- **Readable typography** at all screen sizes
- **Optimized layouts** for different devices
- **Accessible navigation** on mobile devices

## 🔧 Customization

### Theme Colors
You can customize the theme colors by modifying the CSS custom properties in `assets/css/screen.css`:

```css
:root {
    --color-primary: #0066cc;
    --color-primary-hover: #0052a3;
    --color-background: #ffffff;
    --color-surface: #f8f9fa;
    /* ... more variables */
}

[data-theme="dark"] {
    --color-primary: #4dabf7;
    --color-primary-hover: #74c0fc;
    --color-background: #121212;
    --color-surface: #1e1e1e;
    /* ... more variables */
}
```

### Typography
The theme supports three typography options:
- **Sans-serif** (default): Manrope
- **Serif**: Libre Baskerville
- **Monospace**: JetBrains Mono

### Layout Options
- **Classic feed**: Traditional blog layout
- **Typographic feed**: Text-focused layout
- **Parallax feed**: Dynamic scrolling layout

## 🧪 Testing Accessibility

### Automated Testing
- Use browser developer tools to check for accessibility issues
- Test with screen readers (NVDA, JAWS, VoiceOver)
- Validate HTML with W3C validator
- Check color contrast with tools like WebAIM's contrast checker

### Manual Testing Checklist
- [ ] Navigate with keyboard only
- [ ] Test with screen reader
- [ ] Check color contrast ratios
- [ ] Verify focus indicators
- [ ] Test with reduced motion
- [ ] Validate semantic HTML structure
- [ ] Check alt text for images
- [ ] Test skip links and landmarks

## 📄 License

Copyright (c) 2013-2025 Ghost Foundation - Released under the [MIT license](LICENSE).

## 🤝 Contributing

This repo is synced automatically with [TryGhost/Themes](https://github.com/TryGhost/Themes) monorepo. If you're looking to contribute or raise an issue, head over to the main repository [TryGhost/Themes](https://github.com/TryGhost/Themes) where our official themes are developed.

### Accessibility Contributions
When contributing accessibility improvements:
- Follow WCAG 2.1 AA guidelines
- Test with actual assistive technologies
- Include both automated and manual testing
- Document any new accessibility features
- Ensure keyboard navigation works properly

## 🙏 Acknowledgments

- Original Solo theme by Ghost Foundation
- Accessibility improvements based on WCAG 2.1 guidelines
- Dark mode implementation inspired by modern web standards
- Color contrast calculations from [Go Make Things](https://gomakethings.com/dynamically-changing-the-text-color-based-on-background-color-contrast-with-vanilla-js/)
