import React from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BottomTabNavigator from './BottomTabNavigator';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import QuickCartModal from '../components/cart/QuickCartModal';
import { RootStackParamList } from '../types/shopify';
import { COLORS } from '../constants';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <View style={{ flex: 1 }}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={({ navigation }) => ({
              headerShown: true,
              title: 'Product Details',
              headerBackTitleVisible: false,
              headerLeft: () => (
                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  style={{ marginLeft: Platform.OS === 'ios' ? 8 : 0, padding: 8 }}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <Icon
                    name={Platform.OS === 'ios' ? 'chevron-left' : 'arrow-left'}
                    size={Platform.OS === 'ios' ? 28 : 24}
                    color={COLORS.primary}
                  />
                </TouchableOpacity>
              ),
            })}
          />
        </Stack.Navigator>
        <QuickCartModal />
      </View>
    </NavigationContainer>
  );
};

export default AppNavigator;
