import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { closeQuickCartModal } from '../../store/slices/appSlice';
import { selectCartItemCount } from '../../store/selectors/cartSelectors';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants';

const QuickCartModal: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const visible = useAppSelector((s) => s.app.quickCartModalVisible);
  const lastAdded = useAppSelector((s) => s.app.lastAddedItem);
  const cartCount = useAppSelector(selectCartItemCount);

  const handleContinueShopping = () => {
    dispatch(closeQuickCartModal());
  };

  const handleViewCart = () => {
    dispatch(closeQuickCartModal());
    navigation.navigate('MainTabs', { screen: 'Cart' });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleContinueShopping}
    >
      <Pressable style={styles.backdrop} onPress={handleContinueShopping}>
        <Pressable
          style={[
            styles.modal,
            {
              marginTop: insets.top + SPACING.xl,
              marginHorizontal: SPACING.lg,
              maxWidth: width - SPACING.lg * 2,
            },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.iconRow}>
            <View style={styles.iconCircle}>
              <Icon name="check" size={28} color={COLORS.surface} />
            </View>
          </View>
          <Text style={styles.title}>Added to cart</Text>
          {lastAdded && (
            <Text style={styles.itemName} numberOfLines={2}>
              {lastAdded.productTitle}
              {lastAdded.variantTitle !== 'Default Title' &&
                lastAdded.variantTitle !== lastAdded.productTitle &&
                ` · ${lastAdded.variantTitle}`}
            </Text>
          )}
          {cartCount > 0 && (
            <Text style={styles.cartCount}>
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in cart
            </Text>
          )}
          <View style={styles.actions}>
            <Pressable
              style={({ pressed }) => [
                styles.buttonSecondary,
                pressed && styles.buttonSecondaryPressed,
              ]}
              onPress={handleContinueShopping}
            >
              <Text style={styles.buttonSecondaryText}>Continue shopping</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.buttonPrimary,
                pressed && styles.buttonPrimaryPressed,
              ]}
              onPress={handleViewCart}
            >
              <Text style={styles.buttonPrimaryText}>View cart</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  iconRow: {
    marginBottom: SPACING.md,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...TYPOGRAPHY.h2,
    marginBottom: SPACING.xs,
  },
  itemName: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  cartCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
    marginBottom: SPACING.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.md,
    width: '100%',
  },
  buttonSecondary: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  buttonSecondaryPressed: {
    backgroundColor: COLORS.divider,
  },
  buttonSecondaryText: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.text,
  },
  buttonPrimary: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  buttonPrimaryPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  buttonPrimaryText: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.surface,
  },
});

export default QuickCartModal;
