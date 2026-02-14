import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotal,
  selectCartItemCount,
} from '../store/selectors/cartSelectors';
import { updateQuantity, removeFromCart } from '../store/slices/cartSlice';
import ProductImage from '../components/products/ProductImage';
import EmptyState from '../components/ui/EmptyState';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants';

interface CartScreenProps {
  navigation: any;
}

const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const total = useAppSelector(selectCartTotal);
  const itemCount = useAppSelector(selectCartItemCount);

  const handleQuantityChange = (variantId: string, newQuantity: number) => {
    dispatch(updateQuantity({ variantId, quantity: newQuantity }));
  };

  const handleRemove = (variantId: string) => {
    dispatch(removeFromCart(variantId));
  };

  const formatPrice = (amount: number): string => {
    return `CAD ${amount.toFixed(2)}`;
  };

  if (items.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={[styles.header, { paddingTop: insets.top }]}>
          <Text style={styles.title}>Cart</Text>
        </View>
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          message="Add some products to get started!"
          actionLabel="Browse Products"
          onAction={() => navigation.navigate("MainTabs", {screen: 'Products'})}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container]}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Text style={styles.title}>Cart</Text>
        <Text style={styles.itemCount}>{itemCount} {itemCount === 1 ? 'item' : 'items'}</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <ProductImage
              image={item.image}
              width={100}
              height={100}
              resizeMode="cover"
              style={styles.itemImage}
            />

            <View style={styles.itemDetails}>
              <Text style={styles.itemTitle}>{item.productTitle}</Text>
              <Text style={styles.itemVariant}>{item.variantTitle}</Text>
              <Text style={styles.itemPrice}>{formatPrice(parseFloat(item.price.amount))}</Text>

              <View style={styles.quantityControls}>
                <Pressable
                  style={({ pressed }) => [
                    styles.quantityButton,
                    pressed && styles.quantityButtonPressed,
                  ]}
                  onPress={() => handleQuantityChange(item.id, item.quantity - 1)}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease quantity"
                  accessibilityHint={`Decrease quantity of ${item.productTitle}`}
                >
                  <Icon name="minus" size={20} color={COLORS.primary} />
                </Pressable>

                <Text style={styles.quantityText}>{item.quantity}</Text>

                <Pressable
                  style={({ pressed }) => [
                    styles.quantityButton,
                    pressed && styles.quantityButtonPressed,
                  ]}
                  onPress={() => handleQuantityChange(item.id, item.quantity + 1)}
                  disabled={
                    item.variant.quantityAvailable >= 0 &&
                    item.quantity >= item.variant.quantityAvailable
                  }
                  accessibilityRole="button"
                  accessibilityLabel="Increase quantity"
                  accessibilityHint={`Increase quantity of ${item.productTitle}`}
                >
                  <Icon name="plus" size={20} color={COLORS.primary} />
                </Pressable>
              </View>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.removeButton,
                pressed && styles.removeButtonPressed,
              ]}
              onPress={() => handleRemove(item.id)}
              accessibilityRole="button"
              accessibilityLabel="Remove item"
              accessibilityHint={`Remove ${item.productTitle} from cart`}
            >
              <Icon name="delete-outline" size={24} color={COLORS.error} />
            </Pressable>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>{formatPrice(subtotal)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={[styles.totalValue, styles.totalPrice]}>
              {formatPrice(total)}
            </Text>
          </View>
        </View>
      </View>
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
  itemCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  itemImage: {
    borderRadius: 8,
    marginRight: SPACING.md,
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    ...TYPOGRAPHY.bodyBold,
    marginBottom: SPACING.xs,
  },
  itemVariant: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  itemPrice: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    backgroundColor: COLORS.surface,
  },
  quantityButtonPressed: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  quantityText: {
    ...TYPOGRAPHY.bodyBold,
    marginHorizontal: SPACING.md,
    minWidth: 30,
    textAlign: 'center',
  },
  removeButton: {
    justifyContent: 'flex-start',
    padding: SPACING.xs,
    borderRadius: 4,
  },
  removeButtonPressed: {
    backgroundColor: COLORS.error + '15', // 15 = ~8% opacity
  },
  footer: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    padding: SPACING.lg,
  },
  totals: {
    marginBottom: SPACING.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  totalLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  totalValue: {
    ...TYPOGRAPHY.bodyBold,
  },
  totalPrice: {
    ...TYPOGRAPHY.h3,
    color: COLORS.primary,
  },
});

export default CartScreen;
