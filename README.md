# Panchal's Farsan - Luxury Indian Snacks Website

A premium, luxury Next.js frontend website for Panchal's Farsan, a heritage Indian snacks brand specializing in authentic Gujarati farsan.

## 🏆 Features

- **Luxury Design**: Rich royal color palette with maroon, dark green, ivory, and gold accents
- **Fully Responsive**: Mobile-first approach with seamless desktop experience
- **Smooth Animations**: Subtle luxury animations using Framer Motion
- **Premium Typography**: Elegant Playfair Display for headings, clean Inter for body text
- **SEO Optimized**: Comprehensive metadata and Open Graph tags
- **Static Data**: All content managed through TypeScript data files
- **No Backend Required**: Pure frontend implementation

## 🎨 Design Elements

- **Color Scheme**: 
  - Primary: Royal Maroon (#2D0A0A)
  - Secondary: Dark Green (#0D1B0A) 
  - Accent: Gold (#f59e0b)
  - Text: Ivory (#f5f5f5)

- **Typography**:
  - Headings: Playfair Display (Serif)
  - Body: Inter (Sans-serif)

- **Animations**:
  - Entrance animations for all sections
  - Hover effects on interactive elements
  - Smooth transitions between states

## 📁 Project Structure

```
src/
├── app/
│   ├── about/page.tsx          # About Us page
│   ├── contact/page.tsx        # Contact page
│   ├── products/
│   │   ├── page.tsx           # Products listing page
│   │   └── [id]/page.tsx      # Individual product details
│   ├── globals.css            # Global styles and fonts
│   ├── layout.tsx             # Root layout with metadata
│   └── page.tsx               # Home page
├── components/
│   ├── CategoryFilter.tsx     # Product category filter
│   ├── Footer.tsx             # Site footer
│   ├── HeroSection.tsx        # Homepage hero section
│   ├── Navbar.tsx             # Navigation bar
│   ├── ProductCard.tsx        # Product card component
│   └── TestimonialCard.tsx    # Customer testimonial card
├── data/
│   ├── content.ts             # Static content (testimonials, heritage)
│   └── products.ts            # Product data and categories
└── public/
    └── images/                # Placeholder images
```

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Inter)

## 📱 Pages Included

1. **Home Page** (`/`)
   - Full-screen luxury hero section
   - Featured products showcase
   - Brand heritage timeline
   - Customer testimonials
   - Newsletter subscription

2. **Products Page** (`/products`)
   - Elegant product grid layout
   - Category filtering system
   - Animated product cards

3. **Product Detail** (`/products/[id]`)
   - Immersive product imagery
   - Detailed product information
   - Quantity selector
   - Add to cart functionality (UI only)

4. **About Us** (`/about`)
   - Brand legacy story
   - Core values presentation
   - Craft philosophy

5. **Contact** (`/contact`)
   - Luxury contact form
   - Business information
   - FAQ section

## 🎯 Key Components

### Navbar
- Sticky transparent header that becomes solid on scroll
- Mobile-responsive hamburger menu
- Smooth hover animations

### ProductCard
- Premium card design with hover effects
- Featured badge for special products
- Ingredient tags display
- Animated price and CTA

### HeroSection
- Full-screen impactful introduction
- Animated text and image reveal
- Trust indicators and statistics

## 📈 Performance Optimizations

- **Image Optimization**: Next.js Image component for all images
- **Code Splitting**: Automatic with Next.js App Router
- **Lazy Loading**: Components load when in viewport
- **Minified Assets**: Production builds automatically minified

## 🔧 Customization

### Colors
Modify the color palette in `tailwind.config.ts`:
```typescript
colors: {
  'royal-maroon': { /* shades */ },
  'royal-green': { /* shades */ },
  'ivory': { /* shades */ },
  'gold': { /* shades */ },
}
```

### Content
Update static data in:
- `src/data/products.ts` - Product information
- `src/data/content.ts` - Testimonials and heritage content

### Images
Replace placeholder images in `public/images/` with actual product photography.

## 🎨 Design Philosophy

This website embodies luxury through:
- **Spacious Layouts**: Ample white space for premium feel
- **Rich Color Palette**: Deep, sophisticated colors
- **Subtle Animations**: Elegant motion without distraction
- **Typography Hierarchy**: Clear visual content structure
- **Attention to Detail**: Pixel-perfect alignments and spacing

## 📄 License

This is a proprietary project for Panchal's Farsan brand.

---

**Built with ❤️ for preserving Indian culinary heritage**