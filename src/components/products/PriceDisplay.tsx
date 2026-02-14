import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Price, PriceRange } from '../../types/shopify';
import { COLORS, TYPOGRAPHY } from '../../constants';

interface PriceDisplayProps {
  price: Price | PriceRange;
  compareAtPrice?: Price | null;
  variant?: 'default' | 'large' | 'small';
}

const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  compareAtPrice,
  variant = 'default',
}) => {
  const getPriceAmount = (): string => {
    if ('minVariantPrice' in price) {
      // It's a PriceRange
      const min = parseFloat(price.minVariantPrice.amount);
      const max = parseFloat(price.maxVariantPrice.amount);
      if (min === max) {
        return min.toFixed(2);
      }
      return `${min.toFixed(2)} - ${max.toFixed(2)}`;
    }
    return parseFloat(price.amount).toFixed(2);
  };

  const currencyCode = 'minVariantPrice' in price 
    ? price.minVariantPrice.currencyCode 
    : price.currencyCode;

  const formatPrice = (amount: string): string => {
    return `${currencyCode} ${amount}`;
  };

  const textStyle = variant === 'large' 
    ? styles.large 
    : variant === 'small' 
    ? styles.small 
    : styles.default;

  const currentPrice = getPriceAmount();
  const hasComparePrice = compareAtPrice && 
    parseFloat(compareAtPrice.amount) > parseFloat(currentPrice);

  return (
    <View style={styles.container}>
      {hasComparePrice && (
        <Text style={[textStyle, styles.comparePrice]}>
          {formatPrice(parseFloat(compareAtPrice.amount).toFixed(2))}
        </Text>
      )}
      <Text style={[textStyle, styles.currentPrice]}>
        {formatPrice(currentPrice)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  default: {
    ...TYPOGRAPHY.bodyBold,
  },
  large: {
    ...TYPOGRAPHY.h3,
  },
  small: {
    ...TYPOGRAPHY.caption,
  },
  currentPrice: {
    color: COLORS.primary,
  },
  comparePrice: {
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
  },
});

export default PriceDisplay;

