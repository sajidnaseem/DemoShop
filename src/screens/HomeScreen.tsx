import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useGetProductsQuery } from '../store/api/productsApi';
import { RootStackParamList } from '../types/shopify';
import Banner from '../components/home/Banner';
import TrendingProductsCarousel from '../components/home/TrendingProductsCarousel';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import { COLORS } from '../constants';

interface HomeScreenProps {
  navigation: any;
}

type NavigationProp = StackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC<HomeScreenProps> = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { data: products, isLoading, error } = useGetProductsQuery();

  // Get trending products (first 6 products, or you could filter by tags/collections)
  const trendingProducts = useMemo(() => {
    if (!products) return [];
    // For now, take first 6 products as trending
    // In a real app, you'd filter by a "trending" tag or collection
    return products.slice(0, 6);
  }, [products]);

  const handleBannerPress = () => {
    navigation.navigate('Products');
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <LoadingSpinner />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ErrorState
          message="Failed to load products. Please try again."
          onRetry={() => {}}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container]}
      showsVerticalScrollIndicator={false}
    >
      <Banner
        title="Welcome to DemoShop"
        subtitle="Discover amazing products"
        onPress={handleBannerPress}
      />

      {trendingProducts.length > 0 && (
        <TrendingProductsCarousel
          products={trendingProducts}
          title="Trending Products"
        />
      )}

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default HomeScreen;
