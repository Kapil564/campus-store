import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <View style={styles.card}>
      {imageError ? (
        <View style={styles.imageFallback}>
          <Text style={styles.imageFallbackText}>
            {product.name.slice(0, 2).toUpperCase()}
          </Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      )}

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>

        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
          >
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: '100%',
    height: 120,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageFallbackText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B365D',
  },
  content: {
    padding: 12,
    gap: 6,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    lineHeight: 19,
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B365D',
  },
  addButton: {
    backgroundColor: '#F59E0B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addButtonPressed: {
    opacity: 0.8,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: 0.4,
  },
});
