# Riva Land - Next.js Website

A modern, responsive website for Riva Land built with Next.js, React, and Tailwind CSS.

## Features

- ✅ Next.js 14 with App Router
- ✅ React Server Components
- ✅ Tailwind CSS for styling
- ✅ TypeScript for type safety
- ✅ Optimized images with Next.js Image component
- ✅ SEO optimized with metadata API
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Accessible (ARIA labels, skip links)
- ✅ Smooth animations and transitions

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
rivaland/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation and hero section
│   ├── Services.tsx       # Services accordion
│   ├── Feature.tsx        # Feature section
│   ├── Projects.tsx       # Projects list
│   ├── News.tsx           # News cards
│   └── Footer.tsx         # Footer
├── public/                # Static assets
│   └── assets/           # Images, SVGs
├── tailwind.config.js    # Tailwind configuration
├── next.config.js        # Next.js configuration
└── package.json          # Dependencies
```

## Build & Deploy

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel

The project is configured for Vercel deployment. Simply:

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

Or use Vercel CLI:
```bash
vercel
```

## Development

- **Components**: All components are in `/components` directory
- **Styles**: Global styles in `app/globals.css` using Tailwind CSS
- **Images**: Use Next.js `Image` component for optimized images
- **Links**: Use Next.js `Link` component for navigation

## Technologies

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **Next.js Image**: Optimized image component

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© Riva Land 2025. All rights reserved.

