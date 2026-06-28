import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useAppSelector} from '../hooks';
import {formatCurrency, formatDate} from '../utils/format';

const ReceiptPreviewScreen = ({route}: any) => {
  const currentInvoice = useAppSelector(state => state.invoice.currentInvoice);
  const history = useAppSelector(state => state.invoice.history);
  const settings = useAppSelector(state => state.settings);

  const invoice = history.find(item => item.id === route.params?.invoiceId) ?? currentInvoice;

  if (!invoice) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No receipt available yet.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.receiptBox}>
        <Text style={styles.headerText}>{settings.storeName}</Text>
        <Text style={styles.subText}>{settings.storeAddress}</Text>
        <Text style={styles.subText}>Phone: {settings.phoneNumber}</Text>
        <Text style={styles.separator}>====================================</Text>
        <Text style={styles.line}>Invoice Number: {invoice.invoiceNumber}</Text>
        <Text style={styles.line}>Date & Time: {formatDate(invoice.createdAt)}</Text>
        <Text style={styles.separator}>------------------------------------</Text>

        <View style={styles.rowHeading}>
          <Text style={styles.headingText}>Product</Text>
          <Text style={styles.headingText}>Qty</Text>
          <Text style={styles.headingText}>Total</Text>
        </View>

        {invoice.items.map(item => (
          <View key={item.id} style={styles.rowHeading}>
            <Text style={styles.bodyText}>{item.name}</Text>
            <Text style={styles.bodyText}>{item.quantity}</Text>
            <Text style={styles.bodyText}>{formatCurrency(item.price * item.quantity, settings.currencySymbol)}</Text>
          </View>
        ))}

        <Text style={styles.separator}>------------------------------------</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Subtotal</Text>
          <Text style={styles.value}>{formatCurrency(invoice.subtotal, settings.currencySymbol)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Discount</Text>
          <Text style={styles.value}>{formatCurrency(invoice.discount, settings.currencySymbol)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>GST</Text>
          <Text style={styles.value}>{formatCurrency(invoice.gst, settings.currencySymbol)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Grand Total</Text>
          <Text style={styles.value}>{formatCurrency(invoice.grandTotal, settings.currencySymbol)}</Text>
        </View>

        <Text style={styles.separator}>------------------------------------</Text>
        <Text style={styles.footerText}>{settings.footerMessage}</Text>
        <Text style={styles.separator}>====================================</Text>
        <Text style={styles.thankYou}>Thank You</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 16,
  },
  receiptBox: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  headerText: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#111827',
  },
  subText: {
    textAlign: 'center',
    color: '#4b5563',
    marginTop: 2,
  },
  separator: {
    textAlign: 'center',
    color: '#111827',
    marginVertical: 8,
    fontFamily: 'monospace',
  },
  line: {
    color: '#111827',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  rowHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  headingText: {
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },
  bodyText: {
    color: '#111827',
    flex: 1,
    fontFamily: 'monospace',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    color: '#4b5563',
    fontFamily: 'monospace',
  },
  value: {
    color: '#111827',
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  footerText: {
    textAlign: 'center',
    color: '#111827',
    marginTop: 8,
    fontFamily: 'monospace',
  },
  thankYou: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
    color: '#111827',
  },
});

export default ReceiptPreviewScreen;
