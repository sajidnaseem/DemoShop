import {
  selectCartItems,
  selectCartItemCount,
  selectCartSubtotal,
  selectCartTotal,
} from '../cartSelectors';
import { RootState } from '../../index';
import { CartItem } from '../../../../types/shopify';

const mockCartItem: CartItem = {
  id: 'variant-1',
  productId: 'product-1',
  variant: {
    id: 'variant-1',
    title: 'Black / S',
    quantityAvailable: 10,
    availableForSale: true,
    currentlyNotInStock: false,
    price: { amount: '29.99', currencyCode: 'CAD' },
    compareAtPrice: null,
    sku: 'SKU-1',
    selectedOptions: [
      { name: 'Color', value: 'Black' },
      { name: 'Size', value: 'S' },
    ],
    image: null,
    product: {
      id: 'product-1',
      handle: 'test-product',
      options: [],
    },
  },
  quantity: 2,
  selectedOptions: [
    { name: 'Color', value: 'Black' },
    { name: 'Size', value: 'S' },
  ],
  price: { amount: '29.99', currencyCode: 'CAD' },
  image: null,
  productTitle: 'Test Product',
  variantTitle: 'Black / S',
};

const mockState: RootState = {
  cart: {
    items: [mockCartItem],
  },
  product: {
    selectedProduct: null,
    filters: {},
  },
  app: {
    isOnline: true,
    syncQueueStatus: 'idle',
  },
  productsApi: {} as any,
};

describe('cartSelectors', () => {
  describe('selectCartItems', () => {
    it('should return all cart items', () => {
      const result = selectCartItems(mockState);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('variant-1');
    });
  });

  describe('selectCartItemCount', () => {
    it('should calculate total item count', () => {
      const result = selectCartItemCount(mockState);
      expect(result).toBe(2);
    });

    it('should return 0 for empty cart', () => {
      const emptyState = {
        ...mockState,
        cart: { items: [] },
      };
      const result = selectCartItemCount(emptyState);
      expect(result).toBe(0);
    });

    it('should sum quantities for multiple items', () => {
      const multiItemState = {
        ...mockState,
        cart: {
          items: [
            mockCartItem,
            {
              ...mockCartItem,
              id: 'variant-2',
              quantity: 3,
            },
          ],
        },
      };
      const result = selectCartItemCount(multiItemState);
      expect(result).toBe(5);
    });
  });

  describe('selectCartSubtotal', () => {
    it('should calculate subtotal correctly', () => {
      const result = selectCartSubtotal(mockState);
      // 29.99 * 2 = 59.98
      expect(result).toBeCloseTo(59.98, 2);
    });

    it('should return 0 for empty cart', () => {
      const emptyState = {
        ...mockState,
        cart: { items: [] },
      };
      const result = selectCartSubtotal(emptyState);
      expect(result).toBe(0);
    });

    it('should sum prices for multiple items', () => {
      const multiItemState = {
        ...mockState,
        cart: {
          items: [
            mockCartItem,
            {
              ...mockCartItem,
              id: 'variant-2',
              price: { amount: '39.99', currencyCode: 'CAD' },
              quantity: 1,
            },
          ],
        },
      };
      const result = selectCartSubtotal(multiItemState);
      // (29.99 * 2) + (39.99 * 1) = 99.97
      expect(result).toBeCloseTo(99.97, 2);
    });
  });

  describe('selectCartTotal', () => {
    it('should return subtotal (no tax for MVP)', () => {
      const result = selectCartTotal(mockState);
      const subtotal = selectCartSubtotal(mockState);
      expect(result).toBe(subtotal);
    });
  });
});

