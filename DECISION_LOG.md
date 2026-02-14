# Decision Log

## AI Usage Summary

AI was extensively used throughout the planning and development of this mobile shopping app. The AI assistant helped with:

1. **Architecture Planning**: Designed the layered architecture (UI → Redux → RTK Query → Services → Data) with clear separation of concerns
2. **Technology Selection**: Evaluated and recommended Redux Toolkit + RTK Query over alternatives like Zustand, considering the requirement for "predictable and testable" state management
3. **Type Safety**: Provided guidance on TypeScript patterns for type-safe navigation and Redux, ensuring no `any` types
4. **Component Design**: Suggested component structure and separation of concerns, following React Native best practices
5. **UX Patterns**: Referenced Shop.app patterns and modern shopping app UX best practices for loading states, empty states, and error handling
6. **Testing Strategy**: Recommended testing approach focusing on business logic (Redux slices, selectors) rather than full E2E testing

## Technology Decisions

### Chosen Technologies

- **Redux Toolkit + RTK Query**: Chosen for predictable state management, built-in caching, and excellent TypeScript support. RTK Query eliminates the need for a manual cache service.
- **Custom UI Components**: Built all UI components from React Native primitives (`View`, `Text`, `TouchableOpacity`, `Pressable`) to comply with the "no external UI component libraries" constraint
- **Redux Persist**: Used for automatic cart persistence to AsyncStorage, simplifying state rehydration
- **Type-Safe Navigation**: Fully typed navigation using TypeScript with React Navigation's type system
- **react-native-fast-image**: Utility library for better image caching and performance (not a UI component library)
- **react-native-render-html**: Utility library for rendering product descriptions (not a UI component library)

### Rejected Alternatives

- **Zustand**: Rejected in favor of Redux Toolkit due to requirement for "predictable and testable" state management
- **UI Component Libraries** (NativeBase, React Native Elements, UI Kitten): Rejected due to explicit technical constraint
- **Manual Cache Service**: Rejected in favor of RTK Query's built-in caching
- **`any` types in Navigation**: Rejected in favor of fully typed navigation
- **Standard Image Component**: Rejected in favor of `react-native-fast-image` for better performance
- **Full E2E Testing Suite**: Rejected in favor of unit tests for Redux logic, focusing on critical business logic

## Technical Tradeoffs

| Tradeoff | Decision | Impact |
|----------|----------|--------|
| Redux Toolkit vs Zustand | Redux Toolkit | More boilerplate, but better for complex state, testing, and predictability |
| RTK Query vs Manual API Service | RTK Query | Less code, automatic caching, but less fine-grained control |
| Custom UI Components vs Component Library | Custom Components | More development time, but full control, no dependency bloat |
| Redux Persist vs Manual Persistence | Redux Persist | Simpler code, automatic rehydration, but less control over timing |
| Type-Safe Navigation vs Flexible Navigation | Type-Safe Navigation | More upfront type definitions, but catches errors at compile time |
| Unit Tests vs Integration Tests | Unit Tests | Faster test suite, easier to maintain, but less coverage of user flows |
| Offline-First vs Network-First | Cache-First (RTK Query default) | Better offline experience, but potentially stale data until refresh |

## Architecture Decisions

1. **Layered Architecture**: Clear separation (UI → Redux → RTK Query → Services → Data) allows for easier testing and maintenance
2. **RTK Query for API**: Eliminates need for separate API service layer, reduces code significantly
3. **Redux Slices Organization**: Separate slices for cart, products, and app state for clarity and maintainability
4. **Selector Pattern**: Memoized selectors using `createSelector` for performance and testability
5. **Custom Hooks**: Typed hooks (`useAppDispatch`, `useAppSelector`) for better developer experience and type safety
6. **Component Structure**: Reusable UI components (`LoadingSpinner`, `EmptyState`, `ErrorState`) and product-specific components (`ProductCard`, `VariantSelector`, `PriceDisplay`)

## Key Implementation Notes

- All navigation is fully typed with TypeScript (RootStackParamList, typed useNavigation in ProductCard)
- Cart state persists automatically via Redux Persist
- RTK Query handles product caching automatically with 1-hour TTL
- All UI components built from React Native primitives
- Accessibility labels and hints added to all interactive elements (ProductCard: card press, quick-add with context-aware labels)
- Touch targets meet minimum size requirements; quick-add uses hitSlop and minHeight 40
- Error boundaries prevent app crashes
- Loading (skeleton), empty, and error states implemented on ProductsScreen with pull-to-refresh

## Current Implementation Summary (as of codebase snapshot)

### ProductCard (`src/components/products/ProductCard.tsx`)

- **Quick-add logic**: First available variant is derived with `availableForSale` and quantity check. `canQuickAdd` is true only when there is exactly one variant and it’s available.
- **Actions**: Card press → navigate to ProductDetail (productId, productHandle). Quick-add button: if `canQuickAdd`, dispatches `addToCart({ variant, productTitle })` and `openQuickCartModal({ productTitle, variantTitle })`; otherwise navigates to ProductDetail or shows “Select options” / “View” depending on variant count.
- **UI**: Pressable card (opacity on press), ProductImage, PriceDisplay, bottom quick-add button with icon (cart-plus vs cart-outline) and label (“Add to cart” / “Select options” / “View”). Disabled styling when no available variant.
- **Accessibility**: accessibilityRole, accessibilityLabel, accessibilityHint on card; context-aware accessibilityLabel on quick-add button.

### Products screen

- Uses `useGetProductsQuery()`; shows SkeletonLoader when loading, ErrorState on error with retry, EmptyState when no products. FlatList with RefreshControl and refetch.

### Cart & app state

- **cartSlice**: `addToCart` accepts variant + productTitle; enforces availability and quantity; merges quantity for existing variant.
- **appSlice**: `quickCartModalVisible`, `lastAddedItem` (QuickCartItemInfo); `openQuickCartModal` / `closeQuickCartModal` used by ProductCard and QuickCartModal.

### Navigation

- **AppNavigator**: Stack with MainTabs and ProductDetail (header with back button). QuickCartModal rendered at root and driven by app slice.

