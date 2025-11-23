# Modern E-Commerce Store

A beautiful, modern e-commerce frontend built with React, featuring a clean Amazon-inspired design with navy blue and amber color scheme.

## Features

- 🏠 **Home Page** - Hero section with featured products
- 🛍️ **Products Catalog** - Full product listing with category filters and search
- 📦 **Product Detail Pages** - Detailed product information with quantity selector
- 🛒 **Shopping Cart** - Functional cart with quantity management and persistent storage
- 💳 **Checkout** - Complete checkout form with validation
- 🎨 **Modern Design** - Professional navy blue (#1e3a8a) and amber (#f59e0b) color scheme
- 📱 **Responsive** - Mobile-first design that works on all screen sizes
- 🔔 **Toast Notifications** - User feedback for cart actions
- 💾 **Local Storage** - Cart persists across page refreshes

## Tech Stack

- React 18
- React Router DOM
- Context API for state management
- Vite for build tooling
- CSS with custom design system

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation with cart badge
│   └── Toast.jsx       # Toast notifications
├── context/            # React Context
│   └── CartContext.jsx # Global cart state management
├── data/               # Static data
│   └── products.js    # Product catalog
├── pages/              # Page components
│   ├── Home.jsx        # Homepage
│   ├── Products.jsx    # Products catalog
│   ├── ProductDetail.jsx # Product detail page
│   ├── Cart.jsx        # Shopping cart
│   └── Checkout.jsx    # Checkout form
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## Design System

### Colors
- **Primary**: Navy blue (#1e3a8a) - Trust and professionalism
- **Accent**: Amber (#f59e0b) - CTAs and energy
- **Neutral Grays**: Text hierarchy and backgrounds

### Components
- Custom button variants (primary, accent, outline, ghost)
- Product cards with hover effects
- Responsive grid layouts
- Smooth transitions and animations

## Sample Products

The app includes 12 sample products across 4 categories:
- Electronics
- Fashion
- Home
- Sports

## Future Enhancements

- User authentication
- Product reviews and ratings
- Wishlist functionality
- Product sorting options
- Payment integration
- Order history
- User profiles

