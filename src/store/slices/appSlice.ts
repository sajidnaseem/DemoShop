import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface QuickCartItemInfo {
  productTitle: string;
  variantTitle: string;
}

interface AppState {
  isOnline: boolean;
  syncQueueStatus: 'idle' | 'syncing' | 'error';
  quickCartModalVisible: boolean;
  lastAddedItem: QuickCartItemInfo | null;
}

const initialState: AppState = {
  isOnline: true,
  syncQueueStatus: 'idle',
  quickCartModalVisible: false,
  lastAddedItem: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setNetworkStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },
    setSyncQueueStatus: (
      state,
      action: PayloadAction<AppState['syncQueueStatus']>
    ) => {
      state.syncQueueStatus = action.payload;
    },
    openQuickCartModal: (state, action: PayloadAction<QuickCartItemInfo>) => {
      state.quickCartModalVisible = true;
      state.lastAddedItem = action.payload;
    },
    closeQuickCartModal: (state) => {
      state.quickCartModalVisible = false;
      state.lastAddedItem = null;
    },
  },
});

export const {
  setNetworkStatus,
  setSyncQueueStatus,
  openQuickCartModal,
  closeQuickCartModal,
} = appSlice.actions;
export default appSlice.reducer;

