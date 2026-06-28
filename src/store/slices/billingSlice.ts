import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {CartItem, Product} from '../../types';

export interface BillingState {
  items: CartItem[];
  discount: number;
  gstEnabled: boolean;
  gstPercentage: number;
  subtotal: number;
  gst: number;
  grandTotal: number;
}

const initialState: BillingState = {
  items: [],
  discount: 0,
  gstEnabled: true,
  gstPercentage: 5,
  subtotal: 0,
  gst: 0,
  grandTotal: 0,
};

const calculateTotals = (
  items: CartItem[],
  discount: number,
  gstEnabled: boolean,
  gstPercentage: number,
): Pick<BillingState, 'subtotal' | 'gst' | 'grandTotal'> => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = gstEnabled ? subtotal * (gstPercentage / 100) : 0;
  const grandTotal = Math.max(subtotal - discount + gst, 0);

  return {
    subtotal,
    gst,
    grandTotal,
  };
};

const billingSlice = createSlice({
  name: 'billing',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const existingItem = state.items.find(item => item.id === action.payload.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({...action.payload, quantity: 1});
      }

      const totals = calculateTotals(
        state.items,
        state.discount,
        state.gstEnabled,
        state.gstPercentage,
      );
      state.subtotal = totals.subtotal;
      state.gst = totals.gst;
      state.grandTotal = totals.grandTotal;
    },
    increaseItemQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find(entry => entry.id === action.payload);
      if (item) {
        item.quantity += 1;
      }

      const totals = calculateTotals(
        state.items,
        state.discount,
        state.gstEnabled,
        state.gstPercentage,
      );
      state.subtotal = totals.subtotal;
      state.gst = totals.gst;
      state.grandTotal = totals.grandTotal;
    },
    decreaseItemQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find(entry => entry.id === action.payload);
      if (!item) {
        return;
      }

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter(entry => entry.id !== action.payload);
      }

      const totals = calculateTotals(
        state.items,
        state.discount,
        state.gstEnabled,
        state.gstPercentage,
      );
      state.subtotal = totals.subtotal;
      state.gst = totals.gst;
      state.grandTotal = totals.grandTotal;
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      const totals = calculateTotals(
        state.items,
        state.discount,
        state.gstEnabled,
        state.gstPercentage,
      );
      state.subtotal = totals.subtotal;
      state.gst = totals.gst;
      state.grandTotal = totals.grandTotal;
    },
    setDiscount(state, action: PayloadAction<number>) {
      state.discount = Math.max(action.payload, 0);
      const totals = calculateTotals(
        state.items,
        state.discount,
        state.gstEnabled,
        state.gstPercentage,
      );
      state.subtotal = totals.subtotal;
      state.gst = totals.gst;
      state.grandTotal = totals.grandTotal;
    },
    syncBillingSettings(state, action: PayloadAction<{gstEnabled: boolean; gstPercentage: number}>) {
      state.gstEnabled = action.payload.gstEnabled;
      state.gstPercentage = action.payload.gstPercentage;
      const totals = calculateTotals(
        state.items,
        state.discount,
        state.gstEnabled,
        state.gstPercentage,
      );
      state.subtotal = totals.subtotal;
      state.gst = totals.gst;
      state.grandTotal = totals.grandTotal;
    },
    clearCart(state) {
      state.items = [];
      state.discount = 0;
      state.subtotal = 0;
      state.gst = 0;
      state.grandTotal = 0;
    },
    setBillingState(state, action: PayloadAction<BillingState>) {
      return action.payload;
    },
  },
});

export const {
  addItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  removeItem,
  setDiscount,
  syncBillingSettings,
  clearCart,
  setBillingState,
} = billingSlice.actions;

export default billingSlice.reducer;
