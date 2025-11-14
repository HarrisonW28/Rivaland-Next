/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Preserve all custom CSS classes in @layer components
  // CSS in @layer components should be preserved automatically, but safelist ensures it
  safelist: [
    // All component classes
    'hero', 'nav', 'logo', 'menu-toggle', 'nav-links', 'contact-btn', 
    'hero-content', 'highlight', 'intro', 'services', 'services-card', 
    'eyebrow', 'link-button', 'service-list', 'service-item', 'service-header', 
    'accordion-toggle', 'service-content', 'service-button', 'feature', 
    'feature-image', 'feature-copy', 'feature-eyebrow', 'projects', 
    'projects-left', 'projects-button', 'project-list', 'project-card', 
    'project-info', 'project-meta', 'project-status', 'project-location', 
    'arrow-link', 'news', 'news-card', 'news-content', 'news-eyebrow', 
    'news-title', 'news-arrow', 'site-footer', 'footer-top', 'footer-contact', 
    'footer-address', 'footer-links', 'footer-divider', 'footer-bottom', 
    'footer-copyright', 'footer-credit', 'footer-logo', 'skip-link', 
    'button-arrow', 'mobile-divider', 'mobile-contact', 'mobile-logo', 
    'mobile-logo-img', 'contact-btn-mobile', 'link-button-offset',
    'active', 'menu-open', 'has-active-accordion',
  ],
  theme: {
    extend: {
      colors: {
        'rivaland-dark': '#1f2d47',
        'rivaland-blue': '#001428',
        'rivaland-overlay': 'rgba(0, 20, 40, 0.55)',
        'rivaland-teal': '#7DCAD8',
        'rivaland-green': '#02635E',
        'rivaland-light-green': '#9CB7B2',
        'rivaland-text': '#102132',
        'rivaland-highlight': '#55c5e9',
        'rivaland-border': '#d0d0d0',
        'rivaland-light-border': '#a8b8c8',
      },
      fontFamily: {
        'roboto': ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

