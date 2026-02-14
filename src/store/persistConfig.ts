import { PersistConfig } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartState } from '../types/shopify';

// Cart-specific persist configuration
export const cartPersistConfig: PersistConfig<CartState> = {
  key: 'cart',
  storage: AsyncStorage,
  whitelist: ['items'], // Only persist cart items
  blacklist: ['navigation'],
};

