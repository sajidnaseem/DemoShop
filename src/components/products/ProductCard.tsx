import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Product } from '../../types/shopify';
import { RootStackParamList } from '../../types/shopify';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { addToCart } from '../../store/slices/cartSlice';
import { openQuickCartModal } from '../../store/slices/appSlice';
import ProductImage from './ProductImage';
import PriceDisplay from './PriceDisplay';
import { COLORS, SPACING, TYPOGRAPHY, PRODUCT_CARD_IMAGE_HEIGHT } from '../../constants';

interface ProductCardProps {
  product: Product;
}

type NavigationProp = StackNavigationProp<RootStackParamList>;

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const firstImage = product.images?.[0] || null;

  const firstAvailableVariant = product.variants?.find(
    (v) => v.availableForSale && (v.quantityAvailable < 0 || v.quantityAvailable > 0)
  );
  const canQuickAdd = firstAvailableVariant && product.variants?.length === 1;
  const handleCardPress = () => {
    navigation.navigate('ProductDetail', {
      productId: product.id,
      productHandle: product.handle,
    });
  };

  const handleQuickAdd = () => {
    if (canQuickAdd && firstAvailableVariant) {
      dispatch(
        addToCart({
          variant: firstAvailableVariant,
          productTitle: product.title,
        })
      );
      dispatch(
        openQuickCartModal({
          productTitle: product.title,
          variantTitle: firstAvailableVariant.title,
        })
      );
    } else {
      navigation.navigate('ProductDetail', {
        productId: product.id,
        productHandle: product.handle,
      });
    }
  };

  return (
    <View style={styles.card}>
      <Pressable
        style={({ pressed }) => [pressed && styles.cardPressed]}
        onPress={handleCardPress}
        accessibilityRole="button"
        accessibilityLabel={`View ${product.title}`}
        accessibilityHint="Double tap to view product details"
      >
        <ProductImage
          image={firstImage}
          width="100%"
          height={PRODUCT_CARD_IMAGE_HEIGHT}
          resizeMode="cover"
          style={styles.image}
        />
        <View style={styles.contentTop}>
          <Text style={styles.title} numberOfLines={2}>
            {product.title}
          </Text>
          <PriceDisplay price={product.priceRange} />
        </View>
      </Pressable>
      <Pressable
        style={({ pressed: btnPressed }) => [
          styles.quickAddButton,
          btnPressed && styles.quickAddButtonPressed,
          !firstAvailableVariant && styles.quickAddButtonDisabled,
        ]}
        onPress={handleQuickAdd}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityRole="button"
        accessibilityLabel={
          canQuickAdd
            ? `Add ${product.title} to cart`
            : product.variants?.length > 1
            ? 'Select options'
            : 'View product'
        }
      >
        <Icon
          name={canQuickAdd ? 'cart-plus' : 'cart-outline'}
          size={20}
          color={COLORS.surface}
        />
        <Text style={styles.quickAddText}>
          {canQuickAdd
            ? 'Add to cart'
            : product.variants?.length > 1
            ? 'Select options'
            : 'View'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.8,
  },
  image: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  contentTop: {
    padding: SPACING.md,
    paddingBottom: SPACING.xs,
  },
  title: {
    ...TYPOGRAPHY.bodyBold,
    marginBottom: SPACING.xs,
  },
  quickAddButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 6,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    minHeight: 40,
  },
  quickAddButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  quickAddButtonDisabled: {
    backgroundColor: COLORS.border,
    opacity: 0.7,
  },
  quickAddText: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 14,
    color: COLORS.surface,
  },
});

export default ProductCard;

