import cartReducer, {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} from '../cartSlice';
import { ProductVariant } from '../../../../types/shopify';

const mockVariant: ProductVariant = {
  id: 'variant-1',
  title: 'Black / S',
  quantityAvailable: 10,
  availableForSale: true,
  currentlyNotInStock: false,
  price: {
    amount: '29.99',
    currencyCode: 'CAD',
  },
  compareAtPrice: null,
  sku: 'SKU-1',
  selectedOptions: [
    { name: 'Color', value: 'Black' },
    { name: 'Size', value: 'S' },
  ],
  image: {
    id: 'img-1',
    url: 'https://example.com/image.jpg',
  },
  product: {
    id: 'product-1',
    handle: 'test-product',
    options: [],
  },
};

describe('cartSlice', () => {
  const initialState = { items: [] };

  describe('addToCart', () => {
    it('should add a new item to cart', () => {
      const action = addToCart({
        variant: mockVariant,
        productTitle: 'Test Product',
      });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0].id).toBe('variant-1');
      expect(state.items[0].quantity).toBe(1);
    });

    it('should increase quantity if item already exists', () => {
      const stateWithItem = {
        items: [
          {
            id: 'variant-1',
            productId: 'product-1',
            variant: mockVariant,
            quantity: 1,
            selectedOptions: mockVariant.selectedOptions,
            price: mockVariant.price,
            image: mockVariant.image,
            productTitle: 'Test Product',
            variantTitle: mockVariant.title,
          },
        ],
      };

      const action = addToCart({
        variant: mockVariant,
        productTitle: 'Test Product',
      });
      const state = cartReducer(stateWithItem, action);

      expect(state.items[0].quantity).toBe(2);
    });

    it('should not add item if variant is not available for sale', () => {
      const unavailableVariant = {
        ...mockVariant,
        availableForSale: false,
      };

      const action = addToCart({
        variant: unavailableVariant,
        productTitle: 'Test Product',
      });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(0);
    });

    it('should not add item if quantity available is 0', () => {
      const outOfStockVariant = {
        ...mockVariant,
        quantityAvailable: 0,
      };

      const action = addToCart({
        variant: outOfStockVariant,
        productTitle: 'Test Product',
      });
      const state = cartReducer(initialState, action);

      expect(state.items).toHaveLength(0);
    });
  });

  describe('updateQuantity', () => {
    const stateWithItem = {
      items: [
        {
          id: 'variant-1',
          productId: 'product-1',
          variant: mockVariant,
          quantity: 2,
          selectedOptions: mockVariant.selectedOptions,
          price: mockVariant.price,
          image: mockVariant.image,
          productTitle: 'Test Product',
          variantTitle: mockVariant.title,
        },
      ],
    };

    it('should update quantity of existing item', () => {
      const action = updateQuantity({ variantId: 'variant-1', quantity: 5 });
      const state = cartReducer(stateWithItem, action);

      expect(state.items[0].quantity).toBe(5);
    });

    it('should remove item if quantity is 0', () => {
      const action = updateQuantity({ variantId: 'variant-1', quantity: 0 });
      const state = cartReducer(stateWithItem, action);

      expect(state.items).toHaveLength(0);
    });

    it('should not update if item does not exist', () => {
      const action = updateQuantity({ variantId: 'non-existent', quantity: 5 });
      const state = cartReducer(stateWithItem, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(2);
    });
  });

  describe('removeFromCart', () => {
    const stateWithItems = {
      items: [
        {
          id: 'variant-1',
          productId: 'product-1',
          variant: mockVariant,
          quantity: 1,
          selectedOptions: mockVariant.selectedOptions,
          price: mockVariant.price,
          image: mockVariant.image,
          productTitle: 'Test Product',
          variantTitle: mockVariant.title,
        },
        {
          id: 'variant-2',
          productId: 'product-2',
          variant: { ...mockVariant, id: 'variant-2' },
          quantity: 1,
          selectedOptions: mockVariant.selectedOptions,
          price: mockVariant.price,
          image: mockVariant.image,
          productTitle: 'Test Product 2',
          variantTitle: 'White / M',
        },
      ],
    };

    it('should remove item from cart', () => {
      const action = removeFromCart('variant-1');
      const state = cartReducer(stateWithItems, action);

      expect(state.items).toHaveLength(1);
      expect(state.items[0].id).toBe('variant-2');
    });
  });

  describe('clearCart', () => {
    const stateWithItems = {
      items: [
        {
          id: 'variant-1',
          productId: 'product-1',
          variant: mockVariant,
          quantity: 1,
          selectedOptions: mockVariant.selectedOptions,
          price: mockVariant.price,
          image: mockVariant.image,
          productTitle: 'Test Product',
          variantTitle: mockVariant.title,
        },
      ],
    };

    it('should clear all items from cart', () => {
      const action = clearCart();
      const state = cartReducer(stateWithItems, action);

      expect(state.items).toHaveLength(0);
    });
  });
});

