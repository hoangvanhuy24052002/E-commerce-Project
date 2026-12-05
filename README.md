# ShopHub – MERN E-Commerce Store

A full-stack online store built with **MongoDB, Express, React and Node.js**. Customers can browse and search products, add them to a cart, check out and pay, and track their orders. Admins can manage products, orders and users.

## Features

**Shopping**
- Product catalogue with search, category filter and pagination
- Product pages with star ratings and customer reviews (one review per customer)
- Shopping cart saved in the browser, with quantity limited by stock

**Checkout**
- Three steps: sign in, then shipping address, then review and place the order
- Prices, tax (10%) and shipping (free over $100) are **recalculated on the server**, so they can't be changed in the browser
- Payment with **PayPal sandbox** (test money), or a built-in **demo payment** when PayPal isn't configured
- Stock is reduced when an order is paid

**Accounts**
- Register and log in with **JWT authentication**, with passwords hashed using **bcrypt**
- Profile editing and order history
- Protected routes on both the frontend and the API

**Admin dashboard**
- Create, edit and delete products
- View all orders and mark them as delivered
- Manage users (promote or demote admins, delete customers)

## Tech stack

| Part | Technologies |
|---|---|
| Frontend | React 19, Redux Toolkit, React Router 6, React-Bootstrap, Axios, PayPal React SDK |
| Backend | Node.js, Express 5, Mongoose 8, JSON Web Tokens, bcryptjs |
| Database | MongoDB (local or MongoDB Atlas) |

## Project structure

```
backend/
  config/db.js            MongoDB connection
  models/                 User, Product, Order (Mongoose schemas)
  controllers/            Route logic for users, products and orders
  routes/                 Express routers
  middleware/             JWT auth (protect, admin) and error handling
  data/ + seeder.js       Demo users and products
frontend/src/
  redux/slices/           auth, products, cart, orders
  pages/ + components/    Screens, layout and reusable UI
```

## Getting started

**You need:** Node.js 18 or newer, and MongoDB (installed locally, or a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas)).

```bash
# 1. Install dependencies
npm install
npm run install-all

# 2. Configure the backend
cp backend/.env.example backend/.env   # then edit MONGO_URI and JWT_SECRET

# 3. Load demo products and accounts
npm run seed

# 4. Run the API (port 5001) and the React app (port 3000) together
npm run dev
```

Open **http://localhost:3000**.

### Demo accounts (created by the seeder)

| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | admin123 |
| Customer | customer@example.com | customer123 |

### PayPal sandbox (optional)

1. Create a free account at [developer.paypal.com](https://developer.paypal.com) and copy the **sandbox client ID** of the default app.
2. Put it in `backend/.env` as `PAYPAL_CLIENT_ID=...` and restart the server.
3. Pay with one of the sandbox **personal** test accounts PayPal creates for you. No real money is used.

Without a client ID, the order page shows a **Pay now (demo)** button instead.

## API overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/users` · `/api/users/login` | Public (register · log in) |
| GET/PUT | `/api/users/profile` | Logged in |
| GET/PUT/DELETE | `/api/users`, `/api/users/:id` | Admin |
| GET | `/api/products?keyword=&category=&page=` | Public |
| GET | `/api/products/:id` · `/categories` · `/top` | Public |
| POST | `/api/products/:id/reviews` | Logged in |
| POST/PUT/DELETE | `/api/products`, `/api/products/:id` | Admin |
| POST | `/api/orders` | Logged in |
| GET | `/api/orders/myorders` · `/api/orders/:id` | Logged in (own orders) |
| PUT | `/api/orders/:id/pay` | Logged in (own orders) |
| GET · PUT | `/api/orders` · `/api/orders/:id/deliver` | Admin |

## Known limitations / next steps

- The PayPal result is recorded from the browser. A production store would also confirm the payment server-side with PayPal's API (which needs the PayPal secret key).
- Product images are URLs; adding image upload (e.g. Cloudinary) would be a good next step.
- Automated tests (Jest + Supertest for the API) are planned.

Product names, descriptions and images in the demo data come from [DummyJSON](https://dummyjson.com), a free fake-data API.
