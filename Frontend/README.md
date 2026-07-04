# SRM Ecommerce Frontend

A React + Vite ecommerce frontend for a fashion / lifestyle storefront with a customer-facing shopping experience and an admin panel.

## Overview

This frontend project delivers a complete ecommerce experience with:

- Homepage and shop browsing
- Product detail pages
- Search and category filters
- Wishlist and cart management
- User profile and order history
- Admin dashboard with products, orders, analytics, payments, and coupon management
- Firebase auth support with invisible reCAPTCHA
- Redux Toolkit state management
- Axios backend API integration
- Tailwind CSS styling

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios
- Firebase
- Framer Motion
- Lucide React icons
- Sonner notifications
- Recharts

## Installation

```bash
npm install
npm run dev
```

Build production assets:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Project Structure

```text
src/
  App.jsx
  main.jsx
  index.css
  App.css
  firebaseConfig.js
  utils.js
  /services
    api.js
  /store
    index.js
    /slices
      authSlice.js
      productSlice.js
      cartSlice.js
      wishlistSlice.js
  /context
    LoadingContext.jsx
  /components
    Layout.jsx
    Header.jsx
    Footer.jsx
    LoadingScreen.jsx
    ProductCard.jsx
    ProductDetail.jsx
    HeaderSearch.jsx
    HeroBanner.jsx
    TopDeals.jsx
    CategorySection.jsx
    BrandLogos.jsx
    TrustBadges.jsx
    BulkOrderCTA.jsx
    PromoBanners.jsx
    EquipmentBanners.jsx
    ApprovedBy.jsx
    UserNotRegisteredError.jsx
    /ui
      badge.jsx
      button.jsx
      card.jsx
      dialog.jsx
      input.jsx
      Label.jsx
      Skeleton.jsx
      Textarea.jsx
  /pages
    Home.jsx
    Shop.jsx
    Cart.jsx
    Login.jsx
    Register.jsx
    Profile.jsx
    Wishlist.jsx
    MyOrders.jsx
    About.jsx
    Contact.jsx
    Help.jsx
    Careers.jsx
    Stories.jsx
    Corporate.jsx
    PrivacyPolicy.jsx
    RefundPolicy.jsx
    ShippingPolicy.jsx
    TermsAndConditions.jsx
    ConsumerPolicy.jsx
    CouponBottomSheet.jsx
  /Admin
    Analytics.jsx
    Dashboard.jsx
    Orders.jsx
    PaymentInfo.jsx
    Products.jsx
  AdminLayout.jsx
```

## Key Files

### `src/main.jsx`
- App entry point
- Renders the app under `#root`
- Wraps the app in `LoadingProvider`

### `src/App.jsx`
- Main router and page configuration
- Connects Redux provider
- Loads product data and, when authenticated, cart and wishlist data
- Displays `LoadingScreen` while initial data is being fetched
- Contains `ProtectedRoute` and `AdminRoute` guards

### `src/services/api.js`
- Axios instance configured with base URL `http://localhost:5000/api`
- Injects bearer token from `localStorage`
- Auto-logs out on 401 responses

### `src/firebaseConfig.js`
- Initializes Firebase app and auth
- Exports `auth`
- Provides `setupRecaptcha()` for invisible reCAPTCHA on register page

### `src/store/index.js`
- Configures Redux store
- Combines reducers for auth, products, cart, and wishlist

### `src/store/slices/authSlice.js`
- Handles login, logout, and user persistence
- Stores auth state in Redux and `localStorage`
- Provides `setUser` and `updateLocalUser`

### `src/store/slices/productSlice.js`
- Fetches and stores product list
- Tracks loading and error state

### `src/store/slices/cartSlice.js`
- Fetches cart items
- Adds, updates, and removes cart items
- Normalizes cart item data
- Tracks cart total quantity and status

### `src/store/slices/wishlistSlice.js`
- Fetches wishlist items
- Toggles favorites
- Supports local wishlist persistence when user is not authenticated
- Syncs wishlist IDs with localStorage

### `src/context/LoadingContext.jsx`
- Provides a simple loading state context for initialization

## Pages

### Customer-facing pages
- `Home.jsx` — homepage featuring hero banner, top deals, category groups, brand logos, trust badges, and CTA sections
- `Shop.jsx` — product catalog with search and category filters
- `ProductDetail.jsx` — individual product page
- `Cart.jsx` — shopping cart review and management
- `Login.jsx` — login page
- `Register.jsx` — registration page
- `Profile.jsx` — user profile
- `Wishlist.jsx` — saved products
- `MyOrders.jsx` — order history

### Informational pages
- `About.jsx`
- `Contact.jsx`
- `Help.jsx`
- `Careers.jsx`
- `Stories.jsx`
- `Corporate.jsx`
- `PrivacyPolicy.jsx`
- `RefundPolicy.jsx`
- `ShippingPolicy.jsx`
- `TermsAndConditions.jsx`
- `ConsumerPolicy.jsx`
- `CouponBottomSheet.jsx`

## Components

### Layout and navigation
- `Layout.jsx` — page shell with header and footer
- `Header.jsx` — top navigation, search bar, user menu, cart/wishlist counters
- `Footer.jsx` — footer links and legal navigation
- `LoadingScreen.jsx` — initial app loading UI

### Product and content
- `ProductCard.jsx` — product tile used across the store
- `ProductDetail.jsx` — product details display
- `HeaderSearch.jsx` — search input with suggestions
- `HeroBanner.jsx`
- `TopDeals.jsx`
- `CategorySection.jsx`
- `BrandLogos.jsx`
- `TrustBadges.jsx`
- `BulkOrderCTA.jsx`
- `PromoBanners.jsx`
- `EquipmentBanners.jsx`
- `ApprovedBy.jsx`
- `UserNotRegisteredError.jsx`

### UI primitives
- `src/components/ui/button.jsx`
- `src/components/ui/badge.jsx`
- `src/components/ui/card.jsx`
- `src/components/ui/dialog.jsx`
- `src/components/ui/input.jsx`
- `src/components/ui/Label.jsx`
- `src/components/ui/Skeleton.jsx`
- `src/components/ui/Textarea.jsx`

## Admin Panel

### `AdminLayout.jsx`
- Admin sidebar layout
- Mobile-responsive drawer
- Links to admin pages
- Logout button

### Admin pages
- `src/Admin/Dashboard.jsx`
- `src/Admin/Products.jsx`
- `src/Admin/Orders.jsx`
- `src/Admin/Analytics.jsx`
- `src/Admin/PaymentInfo.jsx`
- `src/AdminCoupons.jsx`

## Utilities
- `src/utils/createPageUrl.js` — page route helper
- `src/utils/helpers.js` — formatting, discount calculation, validation, truncation
- `src/utils.js` — utility re-exports

## Feature Summary

- Public storefront with navigation, search, and category filtering
- Auth-protected user experience for cart, wishlist, profile, and orders
- Admin-protected dashboard and management pages
- LocalStorage-backed auth persistence
- Wishlist fallback for unauthenticated users
- Axios API integration with token authentication
- Firebase invisible reCAPTCHA support
- Progressive loading screen while initial app data loads

## Backend Notes

- Backend API is expected at `http://localhost:5000/api`
- Token is saved in `localStorage` and automatically attached to requests
- Unauthorized (401) responses clear auth and redirect to `/login`

## Customization

- Add routes in `src/App.jsx`
- Extend state in `src/store/slices/*`
- Customize UI sections in `src/components`
- Update API URLs in `src/services/api.js`

## Important

- This frontend relies on a backend API server running locally at `http://localhost:5000/api`
- The Firebase config in `src/firebaseConfig.js` is already set up for auth/reCAPTCHA
- Route aliases use `@` imports configured via Vite
