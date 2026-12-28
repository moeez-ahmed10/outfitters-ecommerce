# Outfitters — E-commerce Website

A full-stack e-commerce website built with React and Vite on the frontend and
Node.js, Express and MongoDB (Mongoose) on the backend. This is an academic,
Outfitters-inspired project, not the official Outfitters website.

## Features

- Home page with hero banner, categories and featured products
- About page
- Shop page with category filters and product size selection
- Add-to-bag cart and wishlist toggle (React state)
- Product data page that fetches products from the backend API with Axios
- Contact form saved through the backend API into MongoDB
- Responsive layout for mobile and desktop

## Tech Stack

- **Frontend:** React, Vite, React Router DOM, Axios
- **Backend:** Node.js, Express, Mongoose, CORS, dotenv
- **Database:** MongoDB

## Project Structure

```
frontend/
  src/
    api/axiosInstance.js
    pages/Home.jsx, About.jsx, Shop.jsx, DataDisplay.jsx, Contact.jsx
    App.jsx, App.css, main.jsx
backend/
  models/Product.js, Contact.js
  db.js
  server.js
```

## Getting Started

You need Node.js and a running MongoDB instance (local or Atlas).

### Backend

```bash
cd backend
npm install
cp .env.example .env   # then edit .env if needed
npm start
```

The backend runs at `http://localhost:3000` by default.

### Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the local URL Vite shows, usually `http://localhost:5173`.
Keep both terminals running at the same time, and restart a server after
changing its `.env` file.

## API Routes

```
GET  /api/products   List products stored in MongoDB
POST /api/contact    Save a contact-form message
```

## Notes

- Product records and contact messages are stored in MongoDB. Add product
  documents to the `products` collection to populate the shop/data pages.
- The shopping bag and wishlist use React state and are not saved permanently.

Built by [Moeez Ahmed](https://github.com/moeez-ahmed10).
