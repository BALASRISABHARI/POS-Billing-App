import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {SettingsState} from '../../types';

const initialState: SettingsState = {
  storeName: 'Bright POS',
  storeAddress: 'Main Road, City',
  phoneNumber: '9876543210',
  gstEnabled: true,
  gstPercentage: 5,
  currencySymbol: '₹',
  footerMessage: 'Thank You',
  autoPrint: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSettingsState(state, action: PayloadAction<SettingsState>) {
      return action.payload;
    },
    updateSettings(state, action: PayloadAction<Partial<SettingsState>>) {
      return {...state, ...action.payload};
    },
  },
});

export const {setSettingsState, updateSettings} = settingsSlice.actions;
export default settingsSlice.reducer;
