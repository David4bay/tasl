// src/screens/FilterScreen.js
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ScrollView
} from 'react-native';
import { COLORS } from '../data/staticData';

const FilterScreen = ({ navigation, route }) => {
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [selectedDistance, setSelectedDistance] = useState('Within 5km');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const ratings = [
    { label: '★★★★★', value: 5 },
    { label: '★★★★', value: 4 },
    { label: '★★★', value: 3 },
  ];

  const prices = ['Under ₦5k', '₦5k - ₦10k', '₦10k+'];
  const distances = ['Within 5km', 'Within 2km', 'Within 5km'];

  const handleApply = () => {
    navigation.goBack();
  };

  const handleReset = () => {
    setSelectedRating(null);
    setSelectedPrice(null);
    setSelectedDistance('Within 5km');
    setVerifiedOnly(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Filter</Text>
        <TouchableOpacity onPress={handleReset}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Customer Ratings */}
        <Text style={styles.sectionLabel}>Customer Ratings</Text>
        {ratings.map((r) => (
          <TouchableOpacity
            key={r.value}
            style={styles.filterRow}
            onPress={() => setSelectedRating(selectedRating === r.value ? null : r.value)}
            activeOpacity={0.8}
          >
            <View style={[styles.radio, selectedRating === r.value && styles.radioSelected]}>
              {selectedRating === r.value && <View style={styles.radioDot} />}
            </View>
            <Text style={styles.filterLabel}>{r.label}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.divider} />

        {/* Price Range */}
        <Text style={styles.sectionLabel}>Price Range</Text>
        {prices.map((p) => (
          <TouchableOpacity
            key={p}
            style={styles.filterRow}
            onPress={() => setSelectedPrice(selectedPrice === p ? null : p)}
            activeOpacity={0.8}
          >
            <View style={[styles.radio, selectedPrice === p && styles.radioSelected]}>
              {selectedPrice === p && <View style={styles.radioDot} />}
            </View>
            <Text style={styles.filterLabel}>{p}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.divider} />

        {/* Distance */}
        <Text style={styles.sectionLabel}>Distance</Text>
        {['Within 5km', 'Within 2km', 'Within 5km'].map((d, i) => {
          const labels = ['Within 5km', 'Within 2km', 'Within 5km'];
          const label = labels[i];
          return (
            <TouchableOpacity
              key={i}
              style={styles.filterRow}
              onPress={() => setSelectedDistance(label + i)}
              activeOpacity={0.8}
            >
              <View style={[styles.radio, selectedDistance === label + i && styles.radioSelected]}>
                {selectedDistance === label + i && <View style={styles.radioDot} />}
              </View>
              <Text style={styles.filterLabel}>{label}</Text>
            </TouchableOpacity>
          );
        })}

        <View style={styles.divider} />

        {/* Verification Status */}
        <Text style={styles.sectionLabel}>Verification Status</Text>
        <TouchableOpacity
          style={styles.filterRow}
          onPress={() => setVerifiedOnly(!verifiedOnly)}
          activeOpacity={0.8}
        >
          <View style={[styles.radio, verifiedOnly && styles.radioSelected]}>
            {verifiedOnly && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.filterLabel}>Verified Providers Only</Text>
        </TouchableOpacity>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Apply Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.applyBtn} onPress={handleApply} activeOpacity={0.9}>
          <Text style={styles.applyText}>Apply Filter</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary },
  resetText: { fontSize: 14, color: COLORS.accent, fontWeight: '600' },
  scroll: { flex: 1, paddingHorizontal: 20 },
  sectionLabel: {
    fontSize: 15, fontWeight: '700', color: COLORS.textPrimary,
    marginTop: 20, marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 10, gap: 12,
  },
  radio: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  radioSelected: { borderColor: COLORS.accent },
  radioDot: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: COLORS.accent,
  },
  filterLabel: { fontSize: 14, color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: COLORS.border, marginTop: 12 },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  applyBtn: {
    backgroundColor: COLORS.accent, borderRadius: 12,
    paddingVertical: 16, alignItems: 'center',
  },
  applyText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default FilterScreen;
