import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {Invoice} from '../../types';

interface InvoiceState {
  currentInvoice: Invoice | null;
  history: Invoice[];
}

const initialState: InvoiceState = {
  currentInvoice: null,
  history: [],
};

const invoiceSlice = createSlice({
  name: 'invoice',
  initialState,
  reducers: {
    setCurrentInvoice(state, action: PayloadAction<Invoice | null>) {
      state.currentInvoice = action.payload;
    },
    addInvoiceToHistory(state, action: PayloadAction<Invoice>) {
      state.history = [action.payload, ...state.history];
      state.currentInvoice = action.payload;
    },
    setInvoiceHistory(state, action: PayloadAction<Invoice[]>) {
      state.history = action.payload;
    },
    clearInvoiceState(state) {
      state.currentInvoice = null;
      state.history = [];
    },
  },
});

export const {setCurrentInvoice, addInvoiceToHistory, setInvoiceHistory, clearInvoiceState} =
  invoiceSlice.actions;

export default invoiceSlice.reducer;
