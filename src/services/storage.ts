import AsyncStorage from '@react-native-async-storage/async-storage';
import type { BillingState } from '../store/slices/billingSlice';
import type { Invoice } from '../types';
import type { SettingsState } from '../types';

const SETTINGS_KEY = 'posbilling_settings';
const BILLING_KEY = 'posbilling_billing';
const INVOICE_HISTORY_KEY = 'posbilling_invoice_history';
const CURRENT_INVOICE_KEY = 'posbilling_current_invoice';

export const saveSettings = async (settings: SettingsState): Promise<void> => {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const loadSettings = async (): Promise<SettingsState | null> => {
  const data = await AsyncStorage.getItem(SETTINGS_KEY);
  return data ? (JSON.parse(data) as SettingsState) : null;
};

export const saveBillingState = async (billing: BillingState): Promise<void> => {
  await AsyncStorage.setItem(BILLING_KEY, JSON.stringify(billing));
};

export const loadBillingState = async (): Promise<BillingState | null> => {
  const data = await AsyncStorage.getItem(BILLING_KEY);
  return data ? (JSON.parse(data) as BillingState) : null;
};

export const saveInvoiceHistory = async (history: Invoice[]): Promise<void> => {
  await AsyncStorage.setItem(INVOICE_HISTORY_KEY, JSON.stringify(history));
};

export const loadInvoiceHistory = async (): Promise<Invoice[]> => {
  const data = await AsyncStorage.getItem(INVOICE_HISTORY_KEY);
  return data ? (JSON.parse(data) as Invoice[]) : [];
};

export const saveCurrentInvoice = async (invoice: Invoice | null): Promise<void> => {
  if (invoice) {
    await AsyncStorage.setItem(CURRENT_INVOICE_KEY, JSON.stringify(invoice));
    return;
  }

  await AsyncStorage.removeItem(CURRENT_INVOICE_KEY);
};

export const loadCurrentInvoice = async (): Promise<Invoice | null> => {
  const data = await AsyncStorage.getItem(CURRENT_INVOICE_KEY);
  return data ? (JSON.parse(data) as Invoice) : null;
};
