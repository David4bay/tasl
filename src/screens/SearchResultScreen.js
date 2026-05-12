// src/screens/SearchResultScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  TextInput, SafeAreaView, ScrollView, StatusBar
} from 'react-native';
import { COLORS, searchResults, popularServices, recentSearches } from '../data/staticData';
import { SearchResultCard } from '../components/SharedComponents';
import { SearchResultSkeleton } from '../components/SkeletonLoader';

const SearchResultScreen = ({ navigation, route }) => {
  const [query, setQuery] = useState(route?.params?.query || 'Carpenter');
  const [isLoading, setIsLoading] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(t);
  }, [query]);

  const handleClear = () => {
    setQuery('');
    navigation.navigate('Search');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Search bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={(t) => { setQuery(t); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            returnKeyType="search"
            onSubmitEditing={() => setShowSuggestions(false)}
          />
        </View>
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => navigation.navigate('Filter')}
        >
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Suggestions dropdown */}
      {showSuggestions && (
        <View style={styles.suggestionBox}>
          {recentSearches.filter(s => s.toLowerCase().includes(query.toLowerCase())).map((s, i) => (
            <TouchableOpacity
              key={i}
              style={styles.suggestionItem}
              onPress={() => { setQuery(s); setShowSuggestions(false); }}
            >
              <Text style={styles.suggestionText}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Results header */}
      {!showSuggestions && (
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>
            {searchResults.length} results for "
            <Text style={styles.resultsQuery}>{query}</Text>"
          </Text>
          <TouchableOpacity onPress={handleClear}>
            <Text style={styles.clearText}>Clear Search</Text>
          </TouchableOpacity>
        </View>
      )}

      {isLoading ? (
        <SearchResultSkeleton />
      ) : (
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          {searchResults.map((provider) => (
            <SearchResultCard
              key={provider.id}
              provider={provider}
              onPress={() => navigation.navigate('Profile', { providerId: provider.id })}
            />
          ))}
          {/* Duplicate to show more results */}
          {searchResults.map((provider) => (
            <SearchResultCard
              key={provider.id + '_dup'}
              provider={{ ...provider, id: provider.id + '_dup' }}
              onPress={() => navigation.navigate('Profile', { providerId: provider.id })}
            />
          ))}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: 10,
  },
  backBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 28, color: COLORS.textPrimary, lineHeight: 32 },
  searchBar: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.accentLight, borderRadius: 10,
    paddingHorizontal: 12, height: 44,
    borderWidth: 1.5, borderColor: COLORS.accent,
  },
  searchIcon: { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textPrimary },
  filterBtn: {
    width: 44, height: 44, backgroundColor: COLORS.backgroundGray,
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  filterIcon: { fontSize: 18 },
  suggestionBox: {
    position: 'absolute', top: 72, left: 16, right: 16,
    backgroundColor: '#fff', borderRadius: 12, zIndex: 999,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12, shadowRadius: 8, elevation: 6,
    borderWidth: 1, borderColor: COLORS.border,
  },
  suggestionItem: { paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  suggestionText: { fontSize: 14, color: COLORS.textPrimary },
  resultsHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12,
  },
  resultsCount: { fontSize: 13, color: COLORS.textSecondary },
  resultsQuery: { fontWeight: '700', color: COLORS.textPrimary },
  clearText: { fontSize: 13, color: COLORS.accent, fontWeight: '600' },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 4 },
});

export default SearchResultScreen;
