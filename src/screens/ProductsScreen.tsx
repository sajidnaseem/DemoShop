import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGetProductsQuery } from '../store/api/productsApi';
import ProductCard from '../components/products/ProductCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants';

interface ProductsScreenProps {
  navigation: any;
}

const ProductsScreen: React.FC<ProductsScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { data: products, isLoading, error, refetch, isFetching } =
    useGetProductsQuery();

  const renderProduct = ({ item }: { item: any }) => (
    <ProductCard product={item} />
  );

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Products</Text>
    </View>
  );

  const renderSkeleton = () => (
    <View style={styles.skeletonContainer}>
      {[1, 2, 3].map((i) => (
        <View key={i} style={styles.skeletonCard}>
          <SkeletonLoader width="100%" height={200} borderRadius={8} />
          <View style={styles.skeletonContent}>
            <SkeletonLoader width="80%" height={20} />
            <SkeletonLoader width="40%" height={16} style={{ marginTop: 8 }} />
          </View>
        </View>
      ))}
    </View>
  );

  if (isLoading && !products) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* {renderHeader()} */}
        {renderSkeleton()}
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* {renderHeader()} */}
        <ErrorState
          message="Failed to load products. Please check your connection and try again."
          onRetry={() => refetch()}
        />
      </View>
    );
  }

  if (!products || products.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* {renderHeader()} */}
        <EmptyState
          icon="package-variant"
          title="No products found"
          message="We couldn't find any products at the moment."
        />
      </View>
    );
  }

  return (
    <View style={[styles.container]}>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        // ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={refetch}
            tintColor={COLORS.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    ...TYPOGRAPHY.h2,
  },
  listContent: {
    padding: SPACING.md,
  },
  skeletonContainer: {
    padding: SPACING.md,
  },
  skeletonCard: {
    marginBottom: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    overflow: 'hidden',
  },
  skeletonContent: {
    padding: SPACING.md,
  },
});

export default ProductsScreen;
