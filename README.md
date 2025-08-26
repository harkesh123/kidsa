# Kidsa Playschool Website

A modern, responsive Next.js 14 website for a playschool built with Tailwind CSS, replicating a professional childcare center design.

## 🌟 Features

- **Modern Design**: Clean, colorful design with warm orange (#FF914D), pastel blue (#4DA6FF), and soft beige (#FFF6F0) color palette
- **Responsive Layout**: Fully responsive design that works on all devices
- **Component-Based**: Modular React components for easy maintenance
- **Performance Optimized**: Built with Next.js 14 App Router for optimal performance
- **SEO Ready**: Proper meta tags and structured data
- **Accessibility**: WCAG compliant design with proper semantics

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **Fonts**: Poppins (Google Fonts)
- **Images**: Next.js Image optimization

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playschool-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Design Sections

1. **Hero Section**: Eye-catching introduction with circular image and CTAs
2. **Features**: 4 key feature cards with icons
3. **About**: Company information with feature highlights
4. **Programs**: 4 colorful program cards for different age groups
5. **Stats**: Achievement counters with icons
6. **Instructors**: Team member cards with ratings
7. **Testimonials**: Client feedback cards
8. **Pricing**: 3-tier pricing plans
9. **Blog**: Latest articles and news
10. **Footer**: Contact information and links

## 🎯 Key Components

- `Navbar.tsx` - Responsive navigation with mobile menu
- `Hero.tsx` - Main hero section with circular image design
- `Features.tsx` - Feature cards with icons
- `About.tsx` - About section with image and features
- `Programs.tsx` - Program cards with different colors
- `Stats.tsx` - Statistics section with counters
- `Instructors.tsx` - Team member profiles
- `Testimonials.tsx` - Client testimonials
- `Pricing.tsx` - Pricing plans with popular badge
- `Blog.tsx` - Blog posts preview
- `Footer.tsx` - Site footer with contact info

## 🎨 Color Palette

- **Primary Orange**: #FF914D
- **Primary Blue**: #4DA6FF
- **Primary Beige**: #FFF6F0
- **Accent Red**: #FF4D4D
- **Accent Green**: #4DFF88
- **Accent Purple**: #8B5CF6
- **Accent Teal**: #14B8A6

## 📝 Content Management

All content is stored in `src/constants.ts` for easy management:
- Site configuration
- Navigation links
- Hero content
- Features data
- Programs information
- Team members
- Testimonials
- Pricing plans
- Blog posts

## 🚀 Deployment

The project is ready for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- Railway
- Any platform supporting Node.js

### Deploy to Vercel:
```bash
npm run build
npx vercel
```

## 🛠️ Development

### Available Scripts:
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Project Structure:
```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── About.tsx
│   ├── Programs.tsx
│   ├── Stats.tsx
│   ├── Instructors.tsx
│   ├── Testimonials.tsx
│   ├── Pricing.tsx
│   ├── Blog.tsx
│   └── Footer.tsx
└── constants.ts
```

## 📱 Mobile Responsiveness

- Hero section stacks vertically on mobile
- Navigation collapses to hamburger menu
- Cards collapse to single column layout
- Touch-friendly button sizes
- Optimized image loading

## 🎯 SEO Optimization

- Semantic HTML structure
- Meta tags and Open Graph data
- Alt text for all images
- Proper heading hierarchy
- Clean URL structure

## 📄 License

This project is licensed under the MIT License.
"# kidsa" 
