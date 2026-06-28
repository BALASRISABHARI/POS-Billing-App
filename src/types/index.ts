export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SettingsState {
  storeName: string;
  storeAddress: string;
  phoneNumber: string;
  gstEnabled: boolean;
  gstPercentage: number;
  currencySymbol: string;
  footerMessage: string;
  autoPrint: boolean;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  gst: number;
  grandTotal: number;
  settings: SettingsState;
}
