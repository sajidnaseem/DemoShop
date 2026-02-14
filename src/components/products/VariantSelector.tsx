import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { ProductOption, SelectedOption } from '../../types/shopify';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants';

interface VariantSelectorProps {
  options: ProductOption[];
  selectedOptions: Record<string, string>;
  onOptionSelect: (optionName: string, value: string) => void;
  availableVariants?: Array<{ selectedOptions: SelectedOption[] }>;
}

const VariantSelector: React.FC<VariantSelectorProps> = ({
  options,
  selectedOptions,
  onOptionSelect,
  availableVariants = [],
}) => {
  const isOptionAvailable = (optionName: string, value: string): boolean => {
    if (availableVariants.length === 0) return true;
    
    const testSelection = { ...selectedOptions, [optionName]: value };
    
    return availableVariants.some((variant) => {
      return variant.selectedOptions.every(
        (opt) => testSelection[opt.name] === opt.value
      );
    });
  };

  const renderOption = (option: ProductOption) => {
    const isColor = option.name.toLowerCase() === 'color';
    
    return (
      <View key={option.id} style={styles.optionGroup}>
        <Text style={styles.optionLabel}>{option.name}</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.optionsContainer}
        >
          {option.values.map((value) => {
            const isSelected = selectedOptions[option.name] === value;
            const isAvailable = isOptionAvailable(option.name, value);
            
            return (
              <Pressable
                key={value}
                style={(state) => [
                  isColor ? styles.colorOption : styles.sizeOption,
                  isSelected && styles.selectedOption,
                  !isAvailable && styles.unavailableOption,
                  state.pressed && isAvailable && !isSelected && styles.optionPressed,
                ]}
                onPress={() => onOptionSelect(option.name, value)}
                disabled={!isAvailable}
                accessibilityRole="button"
                accessibilityLabel={`Select ${option.name} ${value}`}
                accessibilityState={{ selected: isSelected, disabled: !isAvailable }}
                accessibilityHint={isAvailable ? 'Double tap to select' : 'This option is not available'}
              >
                {isColor ? (
                  <View
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: value.toLowerCase() },
                      isSelected && styles.selectedColorSwatch,
                    ]}
                  />
                ) : (
                  <Text
                    style={[
                      styles.sizeText,
                      isSelected && styles.selectedText,
                      !isAvailable && styles.unavailableText,
                    ]}
                  >
                    {value}
                  </Text>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {options.map(renderOption)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.md,
  },
  optionGroup: {
    marginBottom: SPACING.lg,
  },
  optionLabel: {
    ...TYPOGRAPHY.bodyBold,
    marginBottom: SPACING.sm,
  },
  optionsContainer: {
    flexDirection: 'row',
  },
  colorOption: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  sizeOption: {
    minWidth: 44,
    height: 44,
    paddingHorizontal: SPACING.md,
    marginRight: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  selectedOption: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  optionPressed: {
    backgroundColor: 'rgba(123, 63, 237, 0.2)', // primaryLight with 20% opacity
    borderColor: COLORS.primaryLight,
  },
  unavailableOption: {
    opacity: 0.5,
  },
  colorSwatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedColorSwatch: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  sizeText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
  },
  selectedText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  unavailableText: {
    color: COLORS.textSecondary,
  },
});

export default VariantSelector;

