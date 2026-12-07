import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CATEGORIES } from '../../data/categories';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Explore CampusStore</Text>
          <Text style={styles.bannerSubtitle}>
            Student Union, Ground Floor • Open Mon–Sat, 8:00 AM – 8:00 PM
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Available Aisles</Text>
          <Text style={styles.cardIntro}>
            Browse {CATEGORIES.length} campus essentials aisles from the Home
            tab.
          </Text>
          <View style={styles.list}>
            {CATEGORIES.map((category) => (
              <View key={category.id} style={styles.listRow}>
                <View style={styles.bullet} />
                <Text style={styles.listText}>{category.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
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
  banner: {
    backgroundColor: '#1B365D',
    borderRadius: 16,
    padding: 20,
    gap: 6,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerSubtitle: {
    fontSize: 13,
    color: '#DBEAFE',
    lineHeight: 19,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  cardIntro: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  list: {
    gap: 8,
    marginTop: 4,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bullet: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#F59E0B',
  },
  listText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1E293B',
  },
});
