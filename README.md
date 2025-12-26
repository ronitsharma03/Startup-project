# Wobble Head Toys E-commerce Store

An anime and cartoon-themed e-commerce website for selling wobble head toys featuring famous cartoon and anime characters.

## Tech Stack

### Frontend
- **React.js** with TypeScript
- **Tailwind CSS** for styling
- **Vite** as build tool
- **React Router** for navigation

### Backend
- **Node.js** with TypeScript
- **Express.js** for API
- **MongoDB** with Mongoose
- **RESTful API** architecture

## Project Structure

```
Startup-project/
├── backend/          # Node.js backend API
│   ├── src/
│   │   ├── models/   # MongoDB models
│   │   ├── routes/   # API routes
│   │   └── server.ts # Express server
│   └── package.json
│
└── frontend/         # React frontend
    ├── src/
    │   ├── components/  # React components
    │   ├── pages/      # Page components
    │   ├── context/     # React context
    │   └── App.tsx
    └── package.json
```

## Features

- 🎨 Anime and cartoon-themed UI with vibrant colors
- 📱 Fully responsive design
- 🛍️ Product browsing and filtering
- 🛒 Shopping cart functionality
- 💳 Checkout process
- 📦 Order management
- ⚡ Fast and optimized performance

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/wobble-head-toys
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

4. (Optional) Seed the database with sample products:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Get all products (supports query params: category, character, search)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)

### Cart
- `GET /api/cart/:sessionId` - Get or create cart
- `POST /api/cart/:sessionId/items` - Add item to cart
- `PUT /api/cart/:sessionId/items/:itemId` - Update cart item
- `DELETE /api/cart/:sessionId/items/:itemId` - Remove item from cart
- `DELETE /api/cart/:sessionId` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:orderNumber` - Get order by order number

## Building for Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in the `dist` directory.

## Styling

The website uses a vibrant anime and cartoon theme with:
- Custom color palette (anime-pink, anime-purple, cartoon-yellow, etc.)
- Animated elements (bounce, wiggle, float)
- Gradient backgrounds
- Responsive grid layouts
- Modern card-based design

## License

ISC

