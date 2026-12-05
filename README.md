# VahanTag - Static Website

A modern, responsive static website built with Next.js, TypeScript, and Tailwind CSS. Similar to NGF132/Sampark, this website showcases vehicle parking tag services.

## Features

- 🎨 Modern, responsive design
- 📱 Mobile-first approach
- ⚡ Static site generation with Next.js
- 🎯 TypeScript for type safety
- 💅 Tailwind CSS for styling
- ♿ Accessible components
- 🔒 Privacy-focused messaging

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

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

### Build for Production

Build a static export:
```bash
npm run build
```

The static files will be generated in the `out` directory, ready to be deployed to any static hosting service.

## Project Structure

```
vahantag/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Footer.tsx       # Footer section
│   ├── Hero.tsx         # Hero section
│   ├── Features.tsx     # Features showcase
│   ├── Products.tsx     # Product listings
│   ├── Stats.tsx        # Statistics section
│   ├── Testimonials.tsx # Customer testimonials
│   ├── ContactSection.tsx # Contact information
│   └── SpecialFeatures.tsx # Special features grid
├── public/              # Static assets (images, etc.)
└── ...config files
```

## Technologies Used

- **Next.js 14** - React framework with static export
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React 18** - UI library

## Deployment

This is a static website, so it can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and upload the `out` directory to your hosting service.

## License

This project is created as a static website template.

