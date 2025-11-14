# Tailwind CSS Setup Instructions

This project has been converted to use Tailwind CSS. Follow these steps to set it up:

## Installation

1. Install Node.js and npm if you haven't already
2. Run the following command in your project directory:

```bash
npm install
```

## Build Process

### Development (with watch mode):
```bash
npm run build-css
```

### Production build:
```bash
npm run build
```

## Usage

After building, update your HTML to use the compiled CSS:

```html
<link rel="stylesheet" href="dist/output.css">
```

Or if using a build tool, import the source file:

```css
@import './style.css';
```

## Custom Colors

The following custom colors are configured in `tailwind.config.js`:
- `rivaland-dark`: #1f2d47
- `rivaland-blue`: #001428
- `rivaland-teal`: #7DCAD8
- `rivaland-green`: #02635E
- `rivaland-light-green`: #9CB7B2
- `rivaland-text`: #102132
- `rivaland-highlight`: #55c5e9

## Notes

- The stylesheet uses Tailwind's `@apply` directive to maintain existing class names
- All responsive breakpoints are preserved
- Custom animations and transitions remain in place
- The HTML structure doesn't need to change - existing classes will work

