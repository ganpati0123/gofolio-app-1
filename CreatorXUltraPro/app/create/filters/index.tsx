// Create Filters Screen (Level 4) - 50+ Filters
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, FlatList, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useFilters } from '../../../src/hooks';
import { mockFilters } from '../../../src/constants';

const { width } = Dimensions.get('window');

export default function FiltersScreen() {
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const router = useRouter();
  const { filters, isLoading } = useFilters();
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [intensity, setIntensity] = useState(100);

  const handleFilterSelect = async (filterId: string) => {
    await light();
    setSelectedFilter(filterId === selectedFilter ? null : filterId);
  };

  const handleApply = async () => {
    await medium();
    router.back();
  };

  const categories = ['All', 'Beauty', 'Color', 'Effect', 'Blur', 'Vintage'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFilters = selectedCategory === 'All' ? filters : filters.filter(f => f.category === selectedCategory.toLowerCase());

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}><Text style={styles.cancel}>Cancel</Text></Pressable>
        <Text style={[styles.title, isDark && styles.textDark]}>Filters</Text>
        <Pressable onPress={handleApply}><Text style={styles.apply}>Apply</Text></Pressable>
      </View>

      {/* Preview */}
      <View style={styles.preview}>
        <Image source={{ uri: `https://picsum.photos/seed/filter${selectedFilter || 'none'}/${width}/400` }} style={styles.previewImage} />
        <View style={styles.previewOverlay}>
          <Text style={styles.previewText}>{selectedFilter ? filters.find(f => f.id === selectedFilter)?.name : 'No Filter'}</Text>
        </View>
      </View>

      {/* Intensity Slider */}
      <View style={styles.intensityContainer}>
        <Text style={[styles.intensityLabel, isDark && styles.textDark]}>Intensity</Text>
        <View style={styles.sliderContainer}>
          <Pressable style={styles.sliderBtn} onPress={() => setIntensity(Math.max(0, intensity - 10))}><Text>-10</Text></Pressable>
          <View style={styles.sliderTrack}>
            <View style={[styles.sliderFill, { width: `${intensity}%` }]} />
          </View>
          <Pressable style={styles.sliderBtn} onPress={() => setIntensity(Math.min(100, intensity + 10))}><Text>+10</Text></Pressable>
        </View>
        <Text style={styles.intensityValue}>{intensity}%</Text>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories} contentContainerStyle={styles.categoriesContent}>
        {categories.map(cat => (
          <Pressable key={cat} style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive, isDark && styles.categoryChipDark]} onPress={() => setSelectedCategory(cat)}>
            <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>{cat}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Filters Grid */}
      <FlatList
        data={filteredFilters}
        renderItem={({ item }) => (
          <Pressable style={[styles.filterItem, selectedFilter === item.id && styles.filterItemSelected, isDark && styles.filterItemDark]} onPress={() => handleFilterSelect(item.id)}>
            <Image source={{ uri: item.preview }} style={styles.filterPreview} />
            {item.isPremium && <View style={styles.premiumBadge}><Text style={styles.premiumText}>PRO</Text></View>}
            <Text style={[styles.filterName, isDark && styles.textDark]}>{item.name}</Text>
            <Text style={[styles.filterCategory, isDark && styles.textSecondary]}>{item.category}</Text>
          </Pressable>
        )}
        keyExtractor={item => item.id}
        numColumns={4}
        contentContainerStyle={styles.filtersGrid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  containerDark: { backgroundColor: '#000000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50 },
  cancel: { fontSize: 16, color: '#8E8E93' },
  title: { fontSize: 18, fontWeight: '600', color: '#000000' },
  apply: { fontSize: 16, fontWeight: '600', color: '#FF2D55' },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  preview: { height: 400, backgroundColor: '#1C1C1E' },
  previewImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  previewOverlay: { position: 'absolute', bottom: 20, left: 20 },
  previewText: { color: '#FFF', fontSize: 18, fontWeight: '600', textShadowColor: 'rgba(0,0,0,0.5)' },
  intensityContainer: { padding: 16, flexDirection: 'row', alignItems: 'center' },
  intensityLabel: { fontSize: 14, color: '#000000', width: 80 },
  sliderContainer: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  sliderBtn: { paddingHorizontal: 12, paddingVertical: 8 },
  sliderTrack: { flex: 1, height: 8, backgroundColor: '#E5E5EA', borderRadius: 4, marginHorizontal: 8 },
  sliderFill: { height: '100%', backgroundColor: '#FF2D55', borderRadius: 4 },
  intensityValue: { width: 40, textAlign: 'right', color: '#8E8E93' },
  categories: { maxHeight: 50 },
  categoriesContent: { paddingHorizontal: 16, gap: 8 },
  categoryChip: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#F2F2F7', borderRadius: 20 },
  categoryChipActive: { backgroundColor: '#FF2D55' },
  categoryChipDark: { backgroundColor: '#1C1C1E' },
  categoryText: { fontSize: 14, color: '#000000' },
  categoryTextActive: { color: '#FFFFFF', fontWeight: '600' },
  filtersGrid: { padding: 12 },
  filterItem: { width: '25%', padding: 4, alignItems: 'center' },
  filterItemSelected: {},
  filterItemDark: {},
  filterPreview: { width: '100%', aspectRatio: 1, borderRadius: 8, marginBottom: 4, opacity: 0.7 },
  premiumBadge: { position: 'absolute', top: 8, right: 12, backgroundColor: '#FFD700', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  premiumText: { fontSize: 10, fontWeight: '600', color: '#000' },
  filterName: { fontSize: 12, color: '#000', textAlign: 'center' },
  filterCategory: { fontSize: 10, color: '#8E8E93', textAlign: 'center' },
});
