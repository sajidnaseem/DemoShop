import React, { useRef, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
} from 'react-native';
import { ProductImage as ProductImageType } from '../../types/shopify';
import ProductImage from './ProductImage';
import { COLORS, SPACING } from '../../constants';

const MAX_ZOOM = 3;
const MIN_ZOOM = 1;

interface ProductImageCarouselProps {
  images: ProductImageType[];
  height?: number;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ProductImageCarousel: React.FC<ProductImageCarouselProps> = ({
  images,
  height = 400,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <View style={[styles.container, { height }]}>
        <ProductImage image={null} width="100%" height={height} />
      </View>
    );
  }

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / SCREEN_WIDTH);
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={SCREEN_WIDTH}
        snapToAlignment="center"
        style={styles.scrollView}
      >
        {images.map((image, index) => (
          <View
            key={image.id || index}
            style={[styles.imageContainer, { width: SCREEN_WIDTH, height }]}
          >
            <ScrollView
              style={[styles.zoomScroll, { width: SCREEN_WIDTH, height }]}
              contentContainerStyle={[
                styles.zoomContent,
                { width: SCREEN_WIDTH, minHeight: height },
              ]}
              minimumZoomScale={MIN_ZOOM}
              maximumZoomScale={MAX_ZOOM}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
              centerContent={Platform.OS === 'ios'}
              bounces={false}
              bouncesZoom={false}
              overScrollMode="never"
            >
              <ProductImage
                image={image}
                width={SCREEN_WIDTH}
                height={height}
                resizeMode="cover"
              />
            </ScrollView>
          </View>
        ))}
      </ScrollView>

      {images.length > 1 && (
        <View style={styles.pagination}>
          {images.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === activeIndex && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  scrollView: {
    flexGrow: 0,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomScroll: {
    flex: 1,
  },
  zoomContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pagination: {
    position: 'absolute',
    bottom: SPACING.md,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surface,
    opacity: 0.5,
  },
  paginationDotActive: {
    opacity: 1,
    width: 24,
    backgroundColor: COLORS.surface,
  },
});

export default ProductImageCarousel;

