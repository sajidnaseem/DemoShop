import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../index';
import { CartItem } from '../../types/shopify';

const selectCartState = (state: RootState) => state.cart;

export const selectCartItems = createSelector(
  [selectCartState],
  (cart) => cart.items
);

export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items: CartItem[]) => {
    return items.reduce((total, item) => total + item.quantity, 0);
  }
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items: CartItem[]) => {
    return items.reduce((total, item) => {
      const price = parseFloat(item.price.amount);
      return total + price * item.quantity;
    }, 0);
  }
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal],
  (subtotal) => subtotal // For MVP, total equals subtotal (no tax)
);

export const selectCartItemByVariantId = (variantId: string) =>
  createSelector([selectCartItems], (items: CartItem[]) =>
    items.find((item) => item.id === variantId)
  );

