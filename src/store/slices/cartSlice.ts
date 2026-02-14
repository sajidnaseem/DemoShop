import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, ProductVariant } from '../../types/shopify';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ variant: ProductVariant; productTitle: string }>) => {
      const { variant, productTitle } = action.payload;
      
      // Check if variant is available
      if (!variant.availableForSale || variant.quantityAvailable <= 0) {
        return;
      }

      // Check if item already exists in cart
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === variant.id
      );

      if (existingItemIndex >= 0) {
        // Increase quantity if item exists
        const existingItem = state.items[existingItemIndex];
        const newQuantity = existingItem.quantity + 1;
        
        // Check stock availability
        if (newQuantity <= variant.quantityAvailable || variant.quantityAvailable < 0) {
          state.items[existingItemIndex].quantity = newQuantity;
        }
      } else {
        // Add new item to cart
        const newItem: CartItem = {
          id: variant.id,
          productId: variant.product?.id || '',
          variant,
          quantity: 1,
          selectedOptions: variant.selectedOptions,
          price: variant.price,
          image: variant.image || null,
          productTitle,
          variantTitle: variant.title,
        };
        state.items.push(newItem);
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ variantId: string; quantity: number }>
    ) => {
      const { variantId, quantity } = action.payload;
      const itemIndex = state.items.findIndex((item) => item.id === variantId);

      if (itemIndex >= 0) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or less
          state.items.splice(itemIndex, 1);
        } else {
          // Update quantity
          const item = state.items[itemIndex];
          const variant = item.variant;
          
          // Check stock availability (allow if quantityAvailable < 0, meaning unlimited)
          if (variant.quantityAvailable < 0 || quantity <= variant.quantityAvailable) {
            state.items[itemIndex].quantity = quantity;
          }
        }
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const variantId = action.payload;
      state.items = state.items.filter((item) => item.id !== variantId);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;

