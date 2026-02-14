import React from 'react';
import { View, StyleSheet, Image, ActivityIndicator } from 'react-native';
import FastImage from 'react-native-fast-image';
import { ProductImage as ProductImageType } from '../../types/shopify';
import { COLORS } from '../../constants';

interface ProductImageProps {
  image: ProductImageType | null | undefined;
  width?: number | string;
  height?: number;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center';
  style?: object;
}

const ProductImage: React.FC<ProductImageProps> = ({
  image,
  width = '100%',
  height = 200,
  resizeMode = 'cover',
  style,
}) => {
  if (!image?.url) {
    return (
      <View style={[styles.placeholder, { width, height }, style]}>
        <ActivityIndicator size="small" color={COLORS.textSecondary} />
      </View>
    );
  }

  return (
    <FastImage
      source={{
        uri: image.url,
        priority: FastImage.priority.normal,
        cache: FastImage.cacheControl.immutable,
      }}
      style={[{ width, height }, style]}
      resizeMode={FastImage.resizeMode[resizeMode]}
    />
  );
};

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProductImage;

