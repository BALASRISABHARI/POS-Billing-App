import React from 'react';
import {ScrollView, StyleSheet, Switch, Text, TextInput, View} from 'react-native';
import {useAppDispatch, useAppSelector} from '../hooks';
import {saveSettings} from '../services/storage';
import {updateSettings} from '../store/slices/settingsSlice';
import {syncBillingSettings} from '../store/slices/billingSlice';

const SettingsScreen = () => {
  const dispatch = useAppDispatch();
  const settings = useAppSelector(state => state.settings);

  const handleUpdateSettings = async (changes: Partial<typeof settings>) => {
    const nextSettings = {...settings, ...changes};
    dispatch(updateSettings(changes));
    dispatch(syncBillingSettings({gstEnabled: nextSettings.gstEnabled, gstPercentage: nextSettings.gstPercentage}));
    await saveSettings(nextSettings);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Store Information</Text>
        <TextInput
          style={styles.input}
          value={settings.storeName}
          onChangeText={text => handleUpdateSettings({storeName: text})}
          placeholder="Store Name"
        />
        <TextInput
          style={styles.input}
          value={settings.storeAddress}
          onChangeText={text => handleUpdateSettings({storeAddress: text})}
          placeholder="Store Address"
        />
        <TextInput
          style={styles.input}
          value={settings.phoneNumber}
          onChangeText={text => handleUpdateSettings({phoneNumber: text})}
          placeholder="Phone Number"
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Billing Settings</Text>
        <View style={styles.row}>
          <Text style={styles.label}>GST Enabled</Text>
          <Switch
            value={settings.gstEnabled}
            onValueChange={value => handleUpdateSettings({gstEnabled: value})}
          />
        </View>
        <TextInput
          style={styles.input}
          value={String(settings.gstPercentage)}
          onChangeText={text => handleUpdateSettings({gstPercentage: Number(text) || 0})}
          placeholder="GST Percentage"
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          value={settings.currencySymbol}
          onChangeText={text => handleUpdateSettings({currencySymbol: text})}
          placeholder="Currency Symbol"
        />
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Receipt Settings</Text>
        <TextInput
          style={styles.input}
          value={settings.footerMessage}
          onChangeText={text => handleUpdateSettings({footerMessage: text})}
          placeholder="Footer Message"
        />
        <View style={styles.row}>
          <Text style={styles.label}>Auto Print</Text>
          <Switch
            value={settings.autoPrint}
            onValueChange={value => handleUpdateSettings({autoPrint: value})}
          />
        </View>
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
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111827',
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
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    color: '#111827',
    fontWeight: '600',
  },
});

export default SettingsScreen;
