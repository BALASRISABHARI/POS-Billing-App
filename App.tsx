import React, {useEffect} from 'react';
import {Provider} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import store from './src/store/store';
import {useAppDispatch} from './src/hooks';
import {loadBillingState, loadCurrentInvoice, loadInvoiceHistory, loadSettings} from './src/services/storage';
import {setBillingState, syncBillingSettings} from './src/store/slices/billingSlice';
import {setSettingsState} from './src/store/slices/settingsSlice';
import {setCurrentInvoice, setInvoiceHistory} from './src/store/slices/invoiceSlice';

function AppContent() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const loadStoredData = async () => {
      const savedSettings = await loadSettings();
      if (savedSettings) {
        dispatch(setSettingsState(savedSettings));
        dispatch(syncBillingSettings({gstEnabled: savedSettings.gstEnabled, gstPercentage: savedSettings.gstPercentage}));
      }

      const savedBilling = await loadBillingState();
      if (savedBilling) {
        dispatch(setBillingState(savedBilling));
      }

      const savedCurrentInvoice = await loadCurrentInvoice();
      if (savedCurrentInvoice) {
        dispatch(setCurrentInvoice(savedCurrentInvoice));
      }

      const savedHistory = await loadInvoiceHistory();
      if (savedHistory.length > 0) {
        dispatch(setInvoiceHistory(savedHistory));
      }
    };

    loadStoredData();
  }, [dispatch]);

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
