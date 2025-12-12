# Body Fitness - React TypeScript Website

A modern, responsive fitness website built with React, TypeScript, Tailwind CSS, and PWA support.

## Features

- ✅ React 18 with TypeScript
- ✅ Tailwind CSS for styling
- ✅ Fully responsive design
- ✅ PWA (Progressive Web App) support
- ✅ Bilingual support (English/Persian)
- ✅ React Router for navigation
- ✅ Modern UI with purple/dark theme
- ✅ All pages implemented (Home, About, Classes, Pricing, Service)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── sections/     # Page sections (Hero, Stats, Programs, etc.)
│   ├── Header.tsx    # Navigation header
│   ├── Footer.tsx    # Footer component
│   ├── Layout.tsx    # Main layout wrapper
│   └── Image.tsx     # Image component with fallback
├── pages/            # Page components
├── i18n/             # Internationalization config
│   └── locales/      # Translation files
└── utils/            # Utility functions
```

## Pages

- **Home**: Hero section, stats, programs, trainers, blog
- **About**: About us content with trainers section
- **Classes**: All available fitness classes
- **Pricing**: Pricing plans (Basic, Standard, Premium)
- **Service**: Services overview

## Language Support

The website supports two languages:
- English (en)
- Persian/Farsi (fa)

Toggle language using the button in the header.

## PWA Features

- Service worker for offline support
- Installable on mobile devices
- Fast loading with caching

## Styling

The project uses Tailwind CSS with a custom color scheme:
- Primary purple: `#7c3aed`
- Dark backgrounds: Various shades of dark blue/gray
- Responsive breakpoints: sm, md, lg

## Icons

Using `react-icons` library with various icon sets:
- Font Awesome icons
- Game Icons
- Heroicons

## Image Handling

Images use Unsplash as a placeholder service. You can replace them with your own images by:
1. Adding images to `public/` folder
2. Updating image paths in components
3. Or using the `Image` component utility

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT

