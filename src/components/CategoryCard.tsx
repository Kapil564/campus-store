import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Category } from '../data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      {imageError ? (
        <View style={styles.imageFallback}>
          <Text style={styles.imageFallbackText}>
            {category.name.slice(0, 2).toUpperCase()}
          </Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      )}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {category.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: '100%',
    height: 108,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: '100%',
    height: 108,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageFallbackText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B365D',
  },
  body: {
    padding: 12,
    minHeight: 56,
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    lineHeight: 19,
  },
});
