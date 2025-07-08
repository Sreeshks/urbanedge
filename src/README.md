# Urban edge interior - React Project Structure

This project has been restructured into a well-organized, modular architecture for better maintainability and scalability.

## 📁 Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── layout/         # Layout components (Navbar, Footer, etc.)
│   ├── product/        # Product-related components
│   └── ui/             # General UI components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── data/               # Static data and constants
└── styles/             # Additional styles (if needed)
```

## 🧩 Components

### Layout Components (`components/layout/`)
- **Navbar.jsx** - Main navigation with logo, menu, cart, and dark mode toggle
- **Footer.jsx** - Footer with company info, links, and contact details
- **Hero.jsx** - Hero section with call-to-action buttons

### Product Components (`components/product/`)
- **ProductCard.jsx** - Individual product card with image, price, rating, and actions
- **ProductModal.jsx** - Detailed product view modal
- **ProductsSection.jsx** - Product grid with category filtering

### UI Components (`components/ui/`)
- **CategoryFilter.jsx** - Category filter buttons
- **FeaturesSection.jsx** - Company features showcase

## 📄 Pages

### Pages (`pages/`)
- **Home.jsx** - Main home page combining all sections

## 🎣 Custom Hooks

### Hooks (`hooks/`)
- **useDarkMode.js** - Dark mode state management

## 🛠️ Utilities

### Utils (`utils/`)
- **formatters.js** - Price, rating, and review formatting functions

## 📊 Data

### Data (`data/`)
- **products.js** - Product and category data

## 🚀 Key Features

- **Modular Architecture** - Each component has a single responsibility
- **Reusable Components** - Components can be easily reused across the app
- **Custom Hooks** - Logic is separated into custom hooks
- **Utility Functions** - Common functions are centralized
- **Data Separation** - Static data is separated from components
- **Type Safety** - Ready for TypeScript integration
- **Scalable Structure** - Easy to add new features and pages

## 🔧 Benefits

1. **Maintainability** - Easy to find and modify specific functionality
2. **Reusability** - Components can be reused in different contexts
3. **Testing** - Each component can be tested independently
4. **Performance** - Better code splitting and lazy loading opportunities
5. **Team Collaboration** - Multiple developers can work on different components
6. **Code Organization** - Clear separation of concerns

## 📝 Usage

To add new components:
1. Create the component in the appropriate folder
2. Import and use it in the relevant page or component
3. Follow the existing naming conventions

To add new pages:
1. Create a new file in the `pages/` folder
2. Import necessary components and data
3. Add routing if needed

This structure makes the codebase more professional, maintainable, and ready for future expansion! 