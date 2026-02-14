import { NavigatorScreenParams } from '@react-navigation/native';
import { RootStackParamList, BottomTabParamList, DrawerParamList } from '../types/shopify';

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export type { RootStackParamList, BottomTabParamList, DrawerParamList };

