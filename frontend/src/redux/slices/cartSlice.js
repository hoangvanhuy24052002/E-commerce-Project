// src/redux/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { logout } from './authSlice';

const load = (key, fallback) => {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : fallback;
};

const round2 = (n) => Math.round(n * 100) / 100;

// Same rules as the backend (backend/controllers/orderController.js) so the summary matches the final order
export const calcCartPrices = (items) => {
  const itemsPrice = round2(items.reduce((sum, i) => sum + i.price * i.qty, 0));
  const shippingPrice = itemsPrice > 100 || itemsPrice === 0 ? 0 : 10;
  const taxPrice = round2(0.1 * itemsPrice);
  return { itemsPrice, shippingPrice, taxPrice, totalPrice: round2(itemsPrice + shippingPrice + taxPrice) };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cartItems: load('cartItems', []),
    shippingAddress: load('shippingAddress', {}),
    paymentMethod: 'PayPal',
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload; // { product, name, image, price, countInStock, qty }
      const existing = state.cartItems.find((x) => x.product === item.product);
      if (existing) {
        existing.qty = item.qty;
      } else {
        state.cartItems.push(item);
      }
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x.product !== action.payload);
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
    },
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem('cartItems');
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout.fulfilled, (state) => {
      state.cartItems = [];
      state.shippingAddress = {};
    });
  },
});

export const { addToCart, removeFromCart, saveShippingAddress, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
