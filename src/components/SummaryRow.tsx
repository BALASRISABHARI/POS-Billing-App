import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

interface Props {
  label: string;
  value: string;
}

const SummaryRow = ({label, value}: Props) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    color: '#4b5563',
    fontSize: 14,
  },
  value: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default SummaryRow;
