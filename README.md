# 🛒 ReduxMart

ReduxMart is a modern, responsive E-Commerce web application built with React, Redux Toolkit, Tailwind CSS, and the DummyJSON API. It simulates a complete online shopping journey, featuring dynamic catalogs, persistent storage states, and protected routing.

## 🚀 Live Demo

```txt
https://redux-mart-ecommerce.vercel.app
```

## 📂 GitHub Repository

```txt
https://github.com/your-username/redux-mart-ecommerce
```

## ✨ Features

* **Authentication (Login & Signup)**: Simulation of credentials using schema validation, custom delays, and JWT token injection.
* **Product Listing & Filtering**: Dynamic display, category filtering (consolidated via parallel endpoints), sorting, and search.
* **Product Search**: Live search queries utilizing input debouncing to optimize network requests.
* **Product Details**: Complete overview page containing product details, image galleries, reviews, and stock levels.
* **Shopping Cart & Wishlist**: ID-based global cart state persisted using Redux Persist, resolving complete details dynamically.
* **Orders**: Simulates checkout receipt logs, converting cart products to order records.
* **User Profile & Notifications**: Simple profile view and event notification logs.
* **UI/UX Aesthetics**: Sleek dark and light mode synchronization, responsive styling, empty states, and skeleton loading frames.
* **Redux State Management**: Managed via slice reducers, Async Thunks, and selectors.

## 🛠️ Tech Stack

* **React.js** (v19)
* **Redux Toolkit** (v2)
* **React Router DOM** (v7)
* **Tailwind CSS** (v4)
* **Axios**
* **Redux Persist**
* **React Hook Form**
* **Zod**
* **DummyJSON API**
* **Vite**

## 📦 Installation & Setup

```bash
git clone https://github.com/your-username/redux-mart-ecommerce.git
cd redux-mart-ecommerce
npm install
npm run dev
```

## 🏗️ Production Build

To compile the application bundle:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

## 🌐 API Integration

* **DummyJSON API** is used for:
  * Products listing (`/products`)
  * Product details (`/products/{id}`)
  * Category definitions (`/products/categories`)
  * Product searching (`/products/search`)
* **Mock/Local Data** (located in `src/mock/` and persisted in LocalStorage) is used for:
  * Authentication (registering and logging users)
  * Orders checkout history
  * User profile details
  * System alerts and notifications

## 📁 Folder Structure

```txt
src
├── app
│   ├── rootReducer.js
│   └── store.js
├── assets
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── components
│   ├── cart
│   ├── category
│   ├── common
│   ├── footer
│   ├── hero
│   ├── navbar
│   ├── product
│   └── wishlist
├── context
│   └── ThemeContext.jsx
├── features
│   ├── auth
│   ├── cart
│   ├── products
│   └── wishlist
├── hooks
│   ├── useAuth.js
│   ├── useCart.js
│   └── useDebounce.js
├── layouts
│   ├── AuthLayout.jsx
│   └── MainLayout.jsx
├── mock
│   ├── auth
│   ├── banners
│   ├── notifications
│   ├── orders
│   ├── products
│   ├── profile
│   └── reviews
├── pages
│   ├── Auth
│   ├── Cart
│   ├── Dashboard
│   ├── Home
│   ├── NotFound
│   ├── Notifications
│   ├── Orders
│   ├── Products
│   ├── Profile
│   └── Wishlist
├── routes
│   └── AppRoutes.jsx
├── services
│   ├── axiosInstance.js
│   └── endpoints.js
├── styles
│   ├── globals.css
│   └── tailwind.css
├── utils
│   ├── constants.js
│   ├── helpers.js
│   ├── localStorage.js
│   └── validationSchemas.js
├── App.jsx
└── main.jsx
```

## 📝 Notes

* **Data Aggregation**: Dynamic categories (like Apparel or Accessories) aggregate multiple DummyJSON subcategories by mapping and initiating parallel requests (`Promise.all`).
* **Cart Footprint**: The Redux cart slice only stores product IDs and quantities. Product metadata is resolved inside memoized selectors to avoid data duplication and stale prices.
* **Responsive Design**: Designed with mobile-first breakpoints, supporting mobile, tablet, and desktop views.
* **Persistent States**: Cart, Wishlist, Theme, and Authentication sessions are persisted inside LocalStorage via Redux Persist and custom contexts.

## 👨‍💻 Author

Shivam  
Frontend Developer
