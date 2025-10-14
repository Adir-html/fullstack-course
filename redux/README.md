# Paradise Nursery 🌱

A beautiful Redux-based houseplant shopping cart application built with React.

## Project Structure

```
redux/
├── public/
│   ├── images/          # Plant images
│   └── index.html       # HTML template
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── App.js       # Main application component
│   │   ├── Header.js    # Navigation header
│   │   └── index.js     # Component exports
│   ├── pages/           # Page components
│   │   ├── Landing.js   # Home page
│   │   ├── Products.js  # Product catalog
│   │   ├── Cart.js      # Shopping cart
│   │   └── index.js     # Page exports
│   ├── redux/           # State management
│   │   ├── store.js     # Redux store configuration
│   │   ├── cartSlice.js # Cart state slice
│   │   └── index.js     # Redux exports
│   ├── styles/          # CSS stylesheets
│   │   └── main.css     # Main styles
│   ├── assets/          # Static assets
│   └── index.js         # Application entry point
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## Features

- 🏠 **Landing Page**: Welcome page with call-to-action
- 🛍️ **Product Catalog**: Browse plants by category (Succulent, Flowering, Air Purifying)
- 🛒 **Shopping Cart**: Add, remove, and modify quantities
- 🔄 **Redux State Management**: Centralized state with Redux Toolkit
- 📱 **Responsive Design**: Mobile-friendly interface
- 🎨 **Clean Styling**: Modern CSS with gradients and animations

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## Redux State Structure

```javascript
{
  cart: {
    items: [],        // Cart items with quantities
    totalItems: 0,    // Total number of items
    totalPrice: 0     // Total cart value
  }
}
```

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Plant Categories

- **Succulent**: Low-maintenance plants (Aloe Vera, Cactus)
- **Flowering**: Beautiful blooming plants (Peace Lily, Orchid)
- **Air Purifying**: Plants that clean the air (Snake Plant, Spider Plant)

## Technologies Used

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **CSS3** - Styling with modern features

## File Organization

- **Components**: Reusable UI components with clean imports
- **Pages**: Route-based page components
- **Redux**: Centralized state management files
- **Styles**: Organized CSS with consistent naming
- **Assets**: Static files and documentation

---

Built with 💚 for plant lovers everywhere!