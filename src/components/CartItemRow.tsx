import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import type {CartItem} from '../types';
import {formatCurrency} from '../utils/format';

interface Props {
  item: CartItem;
  currencySymbol: string;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItemRow = ({item, currencySymbol, onIncrease, onDecrease, onRemove}: Props) => {
  return (
    <View style={styles.card}>
      <View style={styles.infoBox}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.priceText}>{formatCurrency(item.price * item.quantity, currencySymbol)}</Text>
      </View>

      <View style={styles.controlsRow}>
        <View style={styles.quantityBox}>
          <Pressable style={styles.quantityButton} onPress={onDecrease}>
            <Text style={styles.quantityText}>-</Text>
          </Pressable>
          <Text style={styles.quantityValue}>{item.quantity}</Text>
          <Pressable style={styles.quantityButton} onPress={onIncrease}>
            <Text style={styles.quantityText}>+</Text>
          </Pressable>
        </View>

        <Pressable style={styles.removeButton} onPress={onRemove}>
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  priceText: {
    fontSize: 14,
    color: '#4b5563',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quantityButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  quantityValue: {
    minWidth: 24,
    textAlign: 'center',
    fontWeight: '600',
    color: '#111827',
  },
  removeButton: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default CartItemRow;
