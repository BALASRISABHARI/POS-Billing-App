import React from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import {useAppSelector} from '../hooks';
import {formatCurrency, formatDate} from '../utils/format';

const BillingHistoryScreen = ({navigation}: any) => {
  const history = useAppSelector(state => state.invoice.history);
  const settings = useAppSelector(state => state.settings);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Billing History</Text>
      {history.length === 0 ? (
        <Text style={styles.emptyText}>No invoices have been generated yet.</Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <Pressable
              style={styles.card}
              onPress={() => navigation.navigate('ReceiptPreview', {invoiceId: item.id})}>
              <View style={styles.rowBetween}>
                <Text style={styles.invoiceNumber}>{item.invoiceNumber}</Text>
                <Text style={styles.total}>{formatCurrency(item.grandTotal, settings.currencySymbol)}</Text>
              </View>
              <Text style={styles.dateText}>{formatDate(item.createdAt)}</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111827',
  },
  emptyText: {
    color: '#6b7280',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  invoiceNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  total: {
    color: '#16a34a',
    fontWeight: '700',
  },
  dateText: {
    color: '#6b7280',
  },
});

export default BillingHistoryScreen;
