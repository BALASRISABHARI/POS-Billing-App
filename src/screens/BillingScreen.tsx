import React, {useEffect, useState} from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import CartItemRow from '../components/CartItemRow';
import SummaryRow from '../components/SummaryRow';
import {useAppDispatch, useAppSelector} from '../hooks';
import type {Product} from '../types';
import {saveBillingState, saveCurrentInvoice, saveInvoiceHistory} from '../services/storage';
import {addInvoiceToHistory, setCurrentInvoice} from '../store/slices/invoiceSlice';
import {addItem, clearCart, decreaseItemQuantity, increaseItemQuantity, removeItem, setDiscount, syncBillingSettings} from '../store/slices/billingSlice';
import {formatCurrency} from '../utils/format';

const productList: Product[] = [
  {id: 'coffee', name: 'Coffee', price: 50},
  {id: 'tea', name: 'Tea', price: 20},
  {id: 'milk', name: 'Milk', price: 30},
  {id: 'cake', name: 'Cake', price: 60},
  {id: 'sandwich', name: 'Sandwich', price: 80},
];

const BillingScreen = ({navigation}: any) => {
  const dispatch = useAppDispatch();
  const billing = useAppSelector(state => state.billing);
  const settings = useAppSelector(state => state.settings);
  const invoiceHistory = useAppSelector(state => state.invoice.history);
  const [discountText, setDiscountText] = useState(String(billing.discount));

  useEffect(() => {
    dispatch(syncBillingSettings({gstEnabled: settings.gstEnabled, gstPercentage: settings.gstPercentage}));
  }, [dispatch, settings.gstEnabled, settings.gstPercentage]);

  useEffect(() => {
    setDiscountText(String(billing.discount));
  }, [billing.discount]);

  const handleDiscountChange = (value: string) => {
    setDiscountText(value);
    const parsedValue = Number(value);
    if (!Number.isNaN(parsedValue)) {
      dispatch(setDiscount(parsedValue));
    }
  };

  const handleGenerateBill = async () => {
    if (billing.items.length === 0) {
      Alert.alert('Empty cart', 'Please add at least one item before generating a bill.');
      return;
    }

    const invoiceNumber = `INV-${String(invoiceHistory.length + 1).padStart(3, '0')}`;
    const invoice = {
      id: `${Date.now()}`,
      invoiceNumber,
      createdAt: new Date().toISOString(),
      items: billing.items.map(item => ({...item})),
      subtotal: billing.subtotal,
      discount: billing.discount,
      gst: billing.gst,
      grandTotal: billing.grandTotal,
      settings: {...settings},
    };

    dispatch(setCurrentInvoice(invoice));
    dispatch(addInvoiceToHistory(invoice));
    await saveCurrentInvoice(invoice);
    await saveInvoiceHistory([invoice, ...invoiceHistory]);
    await saveBillingState({...billing, items: []});
    dispatch(clearCart());
    navigation.navigate('ReceiptPreview', {invoiceId: invoice.id});
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Billing</Text>
      <Text style={styles.subtitle}>Simple POS billing for a beginner-friendly demo.</Text>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Products</Text>
        {productList.map(product => (
          <View key={product.id} style={styles.productCard}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>{formatCurrency(product.price, settings.currencySymbol)}</Text>
            </View>
            <Pressable style={styles.addButton} onPress={() => dispatch(addItem(product))}>
              <Text style={styles.addButtonText}>Add</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Cart</Text>
        {billing.items.length === 0 ? (
          <Text style={styles.emptyText}>No items in the cart yet.</Text>
        ) : (
          billing.items.map(item => (
            <CartItemRow
              key={item.id}
              item={item}
              currencySymbol={settings.currencySymbol}
              onIncrease={() => dispatch(increaseItemQuantity(item.id))}
              onDecrease={() => dispatch(decreaseItemQuantity(item.id))}
              onRemove={() => dispatch(removeItem(item.id))}
            />
          ))
        )}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Discount</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={discountText}
          onChangeText={handleDiscountChange}
          placeholder="Enter discount"
        />

        <SummaryRow label="Subtotal" value={formatCurrency(billing.subtotal, settings.currencySymbol)} />
        <SummaryRow label="Discount" value={formatCurrency(billing.discount, settings.currencySymbol)} />
        <SummaryRow label="GST" value={formatCurrency(billing.gst, settings.currencySymbol)} />
        <SummaryRow label="Grand Total" value={formatCurrency(billing.grandTotal, settings.currencySymbol)} />

        <Pressable style={styles.generateButton} onPress={handleGenerateBill}>
          <Text style={styles.generateButtonText}>Generate Bill</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    color: '#6b7280',
    marginTop: 4,
    marginBottom: 16,
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#111827',
  },
  productCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  productPrice: {
    color: '#6b7280',
    marginTop: 2,
  },
  addButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  emptyText: {
    color: '#6b7280',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
  },
  generateButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 8,
  },
  generateButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});

export default BillingScreen;
