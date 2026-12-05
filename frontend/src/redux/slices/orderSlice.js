// src/redux/slices/orderSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { getErrorMessage } from '../../utils/api';

export const createOrder = createAsyncThunk('orders/create', async (order, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/orders', order);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchOrderDetails = createAsyncThunk('orders/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/orders/${id}`);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const payOrder = createAsyncThunk('orders/pay', async ({ id, paymentResult }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/orders/${id}/pay`, paymentResult);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deliverOrder = createAsyncThunk('orders/deliver', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/orders/${id}/deliver`);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchMyOrders = createAsyncThunk('orders/fetchMine', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/orders/myorders');
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    order: null,
    loading: false,
    error: null,
    actionLoading: false,
    actionError: null,
    myOrders: [],
    myOrdersLoading: false,
    myOrdersError: null,
  },
  reducers: {
    resetOrder: (state) => {
      state.order = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const setOrder = (state, action) => {
      state.loading = false;
      state.actionLoading = false;
      state.order = action.payload;
    };

    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, setOrder)
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOrderDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderDetails.fulfilled, setOrder)
      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Pay and deliver return the updated order (without the populated user), so keep the user details
    [payOrder, deliverOrder].forEach((thunk) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.actionLoading = true;
          state.actionError = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.actionLoading = false;
          state.order = { ...action.payload, user: state.order?.user || action.payload.user };
        })
        .addCase(thunk.rejected, (state, action) => {
          state.actionLoading = false;
          state.actionError = action.payload;
        });
    });

    builder
      .addCase(fetchMyOrders.pending, (state) => {
        state.myOrdersLoading = true;
        state.myOrdersError = null;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.myOrdersLoading = false;
        state.myOrders = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.myOrdersLoading = false;
        state.myOrdersError = action.payload;
      });
  },
});

export const { resetOrder } = orderSlice.actions;
export default orderSlice.reducer;
