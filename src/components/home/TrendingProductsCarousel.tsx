import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Product, RootStackParamList } from '../../types/shopify';
import ProductCard from '../products/ProductCard';
import { COLORS, SPACING, TYPOGRAPHY, PRODUCT_CARD_FIXED_HEIGHT } from '../../constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
// Match product list card width (full width minus list horizontal padding)
const CARD_WIDTH = SCREEN_WIDTH - SPACING.md * 2;
const CARD_MARGIN = SPACING.md;

interface TrendingProductsCarouselProps {
  products: Product[];
  title?: string;
}

type NavigationProp = StackNavigationProp<RootStackParamList>;

const TrendingProductsCarousel: React.FC<TrendingProductsCarouselProps> = ({
  products,
  title = 'Trending Products',
}) => {
  const navigation = useNavigation<NavigationProp>();
  const scrollViewRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!products || products.length === 0) {
    return null;
  }

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / (CARD_WIDTH + CARD_MARGIN * 2));
    setActiveIndex(index);
  };

  const handleViewAll = () => {
    navigation.navigate('Products');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {products.length > 3 && (
          <Pressable
            style={({ pressed }) => [
              pressed && styles.viewAllPressed,
            ]}
            onPress={handleViewAll}
            accessibilityRole="button"
            accessibilityLabel="View all products"
          >
            <Text style={styles.viewAll}>View All</Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + CARD_MARGIN * 2}
        snapToAlignment="start"
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        {products.map((product, index) => (
          <View
            key={product.id}
            style={[
              styles.cardContainer,
              {
                width: CARD_WIDTH,
                height: PRODUCT_CARD_FIXED_HEIGHT,
                marginLeft: index === 0 ? SPACING.md : CARD_MARGIN,
                marginRight: index === products.length - 1 ? SPACING.md : CARD_MARGIN,
              },
            ]}
          >
            <ProductCard product={product} />
          </View>
        ))}
      </ScrollView>

      {products.length > 1 && (
        <View style={styles.pagination}>
          {products.slice(0, Math.min(products.length, 5)).map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === activeIndex && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  title: {
    ...TYPOGRAPHY.h2,
  },
  viewAll: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.primary,
  },
  viewAllPressed: {
    opacity: 0.7,
  },
  scrollView: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingVertical: SPACING.sm,
  },
  cardContainer: {
    overflow: 'hidden',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.md,
    gap: SPACING.xs,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.border,
  },
  paginationDotActive: {
    width: 24,
    backgroundColor: COLORS.primary,
  },
});

export default TrendingProductsCarousel;

