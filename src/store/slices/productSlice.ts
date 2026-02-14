import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types/shopify';

interface ProductState {
  selectedProduct: Product | null;
  filters: {
    productType?: string;
    vendor?: string;
    tags?: string[];
  };
}

const initialState: ProductState = {
  selectedProduct: null,
  filters: {},
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
    },
    setFilters: (
      state,
      action: PayloadAction<ProductState['filters']>
    ) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
  },
});

export const { setSelectedProduct, setFilters, clearFilters } =
  productSlice.actions;
export default productSlice.reducer;

