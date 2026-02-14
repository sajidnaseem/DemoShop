import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import RenderHTML from 'react-native-render-html';
import { useWindowDimensions } from 'react-native';
import { RootStackParamList, Product, ProductVariant } from '../types/shopify';
import { useGetProductsQuery } from '../store/api/productsApi';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { addToCart } from '../store/slices/cartSlice';
import ProductImageCarousel from '../components/products/ProductImageCarousel';
import VariantSelector from '../components/products/VariantSelector';
import PriceDisplay from '../components/products/PriceDisplay';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants';

type ProductDetailRouteProp = RouteProp<RootStackParamList, 'ProductDetail'>;
type NavigationProp = StackNavigationProp<RootStackParamList>;

const ProductDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const route = useRoute<ProductDetailRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const { productId } = route.params;

  const { data: products, isLoading, error } = useGetProductsQuery();
  const product = products?.find((p) => p.id === productId);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    {}
  );
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);

  // Initialize selected options with first available variant
  React.useEffect(() => {
    if (product && product.options.length > 0 && Object.keys(selectedOptions).length === 0) {
      const initialOptions: Record<string, string> = {};
      product.options.forEach((option) => {
        if (option.values.length > 0) {
          initialOptions[option.name] = option.values[0];
        }
      });
      setSelectedOptions(initialOptions);
    }
  }, [product]);

  const selectedVariant = useMemo(() => {
    if (!product) return null;

    return product.variants.find((variant) => {
      return variant.selectedOptions.every(
        (opt) => selectedOptions[opt.name] === opt.value
      );
    });
  }, [product, selectedOptions]);

  const handleOptionSelect = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  };

  const handleAddToCart = () => {
    if (!product || !selectedVariant) {
      Alert.alert('Error', 'Please select all product options');
      return;
    }

    if (!selectedVariant.availableForSale) {
      Alert.alert('Not Available', 'This variant is not available for sale');
      return;
    }

    if (selectedVariant.quantityAvailable <= 0 && selectedVariant.quantityAvailable >= 0) {
      Alert.alert('Out of Stock', 'This variant is currently out of stock');
      return;
    }

    dispatch(
      addToCart({
        variant: selectedVariant,
        productTitle: product.title,
      })
    );

    Alert.alert('Success', 'Item added to cart', [
      {
        text: 'Continue Shopping',
        style: 'cancel',
      },
      {
        text: 'View Cart',
        onPress: () =>
          navigation.navigate('MainTabs', { screen: 'Cart' as const }),
      },
    ]);
  };

  const isAddToCartDisabled = !selectedVariant || 
    !selectedVariant.availableForSale ||
    (selectedVariant.quantityAvailable <= 0 && selectedVariant.quantityAvailable >= 0);

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <LoadingSpinner />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ErrorState
          message="Failed to load product details. Please try again."
          onRetry={() => navigation.goBack()}
        />
      </View>
    );
  }

  const productImages = product.images || [];

  return (
    <ScrollView
      style={[styles.container]}
      showsVerticalScrollIndicator={false}
    >
      <ProductImageCarousel images={productImages} height={400} />

      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>

        {selectedVariant && (
          <PriceDisplay
            price={selectedVariant.price}
            compareAtPrice={selectedVariant.compareAtPrice}
            variant="large"
          />
        )}

        {product.options.length > 0 && (
          <VariantSelector
            options={product.options}
            selectedOptions={selectedOptions}
            onOptionSelect={handleOptionSelect}
            availableVariants={product.variants}
          />
        )}

        {selectedVariant && (
          <View style={styles.stockInfo}>
            <Text style={styles.stockText}>
              {selectedVariant.quantityAvailable < 0
                ? 'In Stock'
                : selectedVariant.quantityAvailable > 0
                ? `${selectedVariant.quantityAvailable} in stock`
                : 'Out of Stock'}
            </Text>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.addToCartButton,
            pressed && !isAddToCartDisabled && styles.addToCartButtonPressed,
            isAddToCartDisabled && styles.addToCartButtonDisabled,
          ]}
          onPress={handleAddToCart}
          disabled={isAddToCartDisabled}
          accessibilityRole="button"
          accessibilityLabel="Add to cart"
          accessibilityHint="Adds this product variant to your shopping cart"
          accessibilityState={{ disabled: isAddToCartDisabled }}
        >
          <Text
            style={[
              styles.addToCartText,
              isAddToCartDisabled && styles.addToCartTextDisabled,
            ]}
          >
            {isAddToCartDisabled ? 'Not Available' : 'Add to Cart'}
          </Text>
        </Pressable>

        <View style={styles.description}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <View
            style={
              descriptionExpanded
                ? styles.descriptionContent
                : [styles.descriptionContent, styles.descriptionCollapsed]
            }
          >
            <RenderHTML
              contentWidth={width - SPACING.lg * 2}
              source={{ html: product.descriptionHtml || product.description }}
              baseStyle={styles.htmlBase}
            />
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.readMoreButton,
              pressed && styles.readMoreButtonPressed,
            ]}
            onPress={() => setDescriptionExpanded((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={
              descriptionExpanded ? 'Show less' : 'Read full description'
            }
          >
            <Text style={styles.readMoreButtonText}>
              {descriptionExpanded ? 'Show less' : 'Read full description'}
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
  },
  title: {
    ...TYPOGRAPHY.h1,
    marginBottom: SPACING.md,
  },
  stockInfo: {
    marginVertical: SPACING.md,
  },
  stockText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  description: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  descriptionTitle: {
    ...TYPOGRAPHY.h3,
    marginBottom: SPACING.md,
  },
  descriptionContent: {
    overflow: 'hidden',
  },
  descriptionCollapsed: {
    maxHeight: 100,
  },
  readMoreButton: {
    marginTop: SPACING.sm,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  readMoreButtonPressed: {
    opacity: 0.7,
  },
  readMoreButtonText: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.primary,
  },
  htmlBase: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
  },
  addToCartButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: SPACING.lg,
  },
  addToCartButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  addToCartButtonDisabled: {
    backgroundColor: COLORS.border,
    opacity: 0.6,
  },
  addToCartText: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.surface,
  },
  addToCartTextDisabled: {
    color: COLORS.textSecondary,
  },
});

export default ProductDetailScreen;

