import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CategoryCard } from './src/components/CategoryCard';
import { CATEGORIES, Category } from './src/data/categories';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const handleCategoryPress = (category: Category) => {
    Alert.alert(
      category.name,
      `Selected "${category.name}". Category browsing opens in the next milestone.`,
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.headerTopRow}>
              <Text style={styles.brandName}>CampusStore</Text>
              <View style={styles.campusBadge}>
                <Text style={styles.campusBadgeText}>Campus Hub</Text>
              </View>
            </View>

            <Text style={styles.tagline}>Ready for your next class</Text>

            <View style={styles.locationRow}>
              <View style={styles.locationDot} />
              <Text style={styles.locationText}>
                Main Campus • Student Union, Ground Floor
              </Text>
            </View>
          </View>

          <View style={styles.searchSection}>
            <Text style={styles.searchLabel}>Quick Search</Text>
            <View style={styles.searchInputRow}>
              <TextInput
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search stationery, snacks, bottles, study gear..."
                placeholderTextColor="#64748B"
                returnKeyType="search"
                accessibilityLabel="Search campus essentials"
              />
              {searchQuery.length > 0 && (
                <Pressable
                  onPress={() => setSearchQuery('')}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search query"
                  style={({ pressed }) => [
                    styles.clearButton,
                    pressed && styles.clearButtonPressed,
                  ]}
                >
                  <Text style={styles.clearButtonText}>Clear</Text>
                </Pressable>
              )}
            </View>
            {trimmedQuery.length > 0 && (
              <Text style={styles.searchPreview}>
                Searching for: {trimmedQuery}
              </Text>
            )}
          </View>

          <View style={styles.categorySection}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <Text style={styles.sectionIntro}>
              Explore everyday essentials curated for student life—from lecture
              notebooks and desk stationery to quick study snacks, reusable
              water bottles, study gear, and dorm room staples.
            </Text>
            <View style={styles.categoryGrid}>
              {CATEGORIES.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onPress={handleCategoryPress}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 16,
  },
  header: {
    backgroundColor: '#1B365D',
    borderRadius: 16,
    padding: 20,
    gap: 10,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  brandName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  campusBadge: {
    backgroundColor: '#F59E0B',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  campusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  tagline: {
    fontSize: 16,
    fontWeight: '500',
    color: '#DBEAFE',
    lineHeight: 22,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  locationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },
  locationText: {
    flexShrink: 1,
    fontSize: 13,
    fontWeight: '500',
    color: '#E2E8F0',
    lineHeight: 18,
  },
  searchSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },
  searchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  clearButton: {
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  clearButtonPressed: {
    opacity: 0.75,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  searchPreview: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1B365D',
    marginTop: 2,
  },
  categorySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionIntro: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginTop: 4,
  },
});
