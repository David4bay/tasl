// src/screens/SearchScreen.js
import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  TextInput, SafeAreaView, ScrollView, StatusBar
} from 'react-native';
import { COLORS, popularServices, recentSearches } from '../data/staticData';

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [isActive, setIsActive] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = () => {
    if (query.trim()) {
      navigation.navigate('SearchResult', { query: query.trim() });
    }
  };

  const handleServicePress = (name) => {
    navigation.navigate('SearchResult', { query: name });
  };

  const handleRecentPress = (term) => {
    setQuery(term);
    navigation.navigate('SearchResult', { query: term });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Search bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <View style={[styles.searchBar, isActive && styles.searchBarActive]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Plumbers, electricians, carpenters etc"
            placeholderTextColor="#9CA3AF"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsActive(true)}
            onBlur={() => setIsActive(false)}
            returnKeyType="search"
            onSubmitEditing={handleSubmit}
            autoFocus
          />
        </View>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => navigation.navigate('Filter')}
        >
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Popular Services */}
        <Text style={styles.sectionTitle}>Popular Services</Text>
        <View style={styles.serviceGrid}>
          {popularServices.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={styles.serviceChip}
              onPress={() => handleServicePress(s.name)}
              activeOpacity={0.8}
            >
              <Text style={styles.serviceText}>{s.name}</Text>
              <Text style={styles.arrowIcon}> ↗</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Searches */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Recent Searches</Text>
        {recentSearches.map((term, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.recentItem}
            onPress={() => handleRecentPress(term)}
            activeOpacity={0.7}
          >
            <Text style={styles.recentText}>{term}</Text>
            <Text style={styles.trendIcon}> ↗</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 10,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { fontSize: 28, color: COLORS.textPrimary, lineHeight: 32 },
  searchBar: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.backgroundGray,
    borderRadius: 10, paddingHorizontal: 12, height: 44,
    borderWidth: 1.5, borderColor: 'transparent',
  },
  searchBarActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentLight },
  searchIcon: { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textPrimary },
  filterBtn: {
    width: 44, height: 44, backgroundColor: COLORS.backgroundGray,
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  filterIcon: { fontSize: 18 },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 14 },
  serviceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  serviceChip: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 8,
    backgroundColor: COLORS.backgroundGray,
    borderRadius: 20, borderWidth: 1, borderColor: COLORS.border,
  },
  serviceText: { fontSize: 13, color: COLORS.textPrimary, fontWeight: '500' },
  arrowIcon: { fontSize: 12, color: COLORS.textSecondary },
  recentItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  recentText: { fontSize: 15, color: COLORS.textPrimary, flex: 1 },
  trendIcon: { fontSize: 14, color: COLORS.textSecondary },
});

export default SearchScreen;
