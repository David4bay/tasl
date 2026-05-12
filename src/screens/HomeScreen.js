// src/screens/HomeScreen.js
import React, { useState, useEffect, Suspense } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, TextInput, StatusBar, SafeAreaView
} from 'react-native';
import { COLORS, categories, featuredProviders, popularServices } from '../data/staticData';
import { ProviderCard } from '../components/SharedComponents';
import { HomeSkeleton } from '../components/SkeletonLoader';

const HomeContent = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');

  const handleSearch = () => {
    if (searchText.trim()) {
      navigation.navigate('SearchResult', { query: searchText });
    } else {
      navigation.navigate('Search');
    }
  };

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      {/* Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Earn Rewards by Referring Friends!</Text>
        <Text style={styles.bannerSub}>
          Invite your friends and earn up to{' '}
          <Text style={styles.bannerHighlight}>₦2000</Text> when they sign up.
        </Text>
      </View>

      {/* Categories */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.categoryGrid}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryItem}
            onPress={() => navigation.navigate('SearchResult', { query: cat.name })}
            activeOpacity={0.8}
          >
            <View style={styles.categoryIcon}>
              <Text style={styles.categoryEmoji}>{cat.icon}</Text>
            </View>
            <Text style={styles.categoryName}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Featured Providers */}
      <Text style={[styles.sectionTitle, { marginTop: 24, marginBottom: 14 }]}>Featured Providers</Text>
      <View style={styles.providersRow}>
        {featuredProviders.map((p) => (
          <ProviderCard
            key={p.id}
            provider={p}
            onPress={() => navigation.navigate('Profile', { providerId: p.id })}
          />
        ))}
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const HomeScreen = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarInitial}>R</Text>
          </View>
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.greeting}>Hi Rukky</Text>
            <View style={styles.locationRow}>
              <Text style={styles.locationPin}>📍</Text>
              <Text style={styles.location}>Ikeja Lagos</Text>
              <Text style={styles.chevron}>›</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Text style={styles.notifIcon}>🔔</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Plumbers, electricians, carpenters etc"
            placeholderTextColor="#9CA3AF"
            value={searchText}
            onChangeText={setSearchText}
            onFocus={() => navigation.navigate('Search')}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ScrollView style={{ flex: 1 }}>
          <HomeSkeleton />
        </ScrollView>
      ) : (
        <HomeContent navigation={navigation} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatarSmall: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  avatarInitial: { color: '#fff', fontSize: 16, fontWeight: '700' },
  greeting: { color: '#fff', fontSize: 15, fontWeight: '700' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  locationPin: { fontSize: 11 },
  location: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginLeft: 2 },
  chevron: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginLeft: 2 },
  notifBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  notifIcon: { fontSize: 18 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 10,
  },
  searchBar: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 10,
    paddingHorizontal: 12, height: 44,
  },
  searchIcon: { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textPrimary },
  filterBtn: {
    width: 44, height: 44, backgroundColor: '#fff',
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  filterIcon: { fontSize: 18 },
  scroll: {
    flex: 1, backgroundColor: COLORS.background,
    borderTopLeftRadius: 0, paddingHorizontal: 16, paddingTop: 20,
  },
  banner: {
    backgroundColor: COLORS.primary,
    borderRadius: 14, padding: 16, marginBottom: 24,
  },
  bannerTitle: { color: '#fff', fontSize: 14, fontWeight: '700', marginBottom: 4 },
  bannerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, lineHeight: 18 },
  bannerHighlight: { color: COLORS.accent, fontWeight: '700' },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  categoryGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 10,
  },
  categoryItem: {
    width: '22%', alignItems: 'center',
  },
  categoryIcon: {
    width: 52, height: 52, borderRadius: 12,
    backgroundColor: COLORS.backgroundGray,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 6,
  },
  categoryEmoji: { fontSize: 22 },
  categoryName: { fontSize: 11, color: COLORS.textSecondary, textAlign: 'center', fontWeight: '500' },
  providersRow: { flexDirection: 'row' },
});

export default HomeScreen;
