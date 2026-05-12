// src/components/SharedComponents.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../data/staticData';

export const StarRating = ({ rating, size = 12 }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Text key={i} style={{ fontSize: size, color: i <= Math.round(rating) ? COLORS.star : '#D1D5DB' }}>
        ★
      </Text>
    );
  }
  return <View style={{ flexDirection: 'row' }}>{stars}</View>;
};

export const Badge = ({ label, type = 'default' }) => {
  const badgeStyles = {
    topRated: { bg: COLORS.topRatedBg, text: COLORS.topRatedText },
    fastResponder: { bg: COLORS.fastResponderBg, text: COLORS.fastResponderText },
    verification: { bg: '#EEF2FF', text: '#3730A3' },
    default: { bg: COLORS.backgroundGray, text: COLORS.textSecondary },
  };
  const style = badgeStyles[type] || badgeStyles.default;
  return (
    <View style={[styles.badge, { backgroundColor: style.bg }]}>
      {type === 'topRated' && <Text style={{ fontSize: 10, marginRight: 2 }}>👑</Text>}
      {type === 'fastResponder' && <Text style={{ fontSize: 10, marginRight: 2 }}>⚡</Text>}
      <Text style={[styles.badgeText, { color: style.text }]}>{label}</Text>
    </View>
  );
};

export const ProviderAvatar = ({ name, size = 48 }) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];
  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colors[colorIndex],
        },
      ]}
    >
      <Text style={[styles.avatarText, { fontSize: size * 0.35 }]}>{initials}</Text>
      <View
        style={[
          styles.onlineIndicator,
          { width: size * 0.25, height: size * 0.25, borderRadius: size * 0.125, bottom: 1, right: 1 },
        ]}
      />
    </View>
  );
};

export const ProviderCard = ({ provider, onPress, compact = false }) => (
  <TouchableOpacity style={styles.providerCard} onPress={onPress} activeOpacity={0.9}>
    <View style={styles.providerCardInner}>
      <ProviderAvatar name={provider.name} size={compact ? 48 : 60} />
      {provider.verified && (
        <View style={styles.verifiedBadge}>
          <Text style={{ fontSize: 10 }}>✓</Text>
        </View>
      )}
    </View>
    <Text style={styles.providerName} numberOfLines={1}>{provider.name}</Text>
    <Text style={styles.providerCat}>{provider.category}</Text>
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
      <Text style={styles.starIcon}>★</Text>
      <Text style={styles.ratingText}>{provider.rating}</Text>
      <Text style={styles.reviewCount}> ({provider.reviewCount ?? provider.reviews})</Text>
    </View>
  </TouchableOpacity>
);

export const SearchResultCard = ({ provider, onPress }) => (
  <TouchableOpacity style={styles.searchCard} onPress={onPress} activeOpacity={0.9}>
    <View style={{ position: 'relative' }}>
      <ProviderAvatar name={provider.name} size={48} />
    </View>
    <View style={styles.searchCardInfo}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <Text style={styles.searchCardName}>{provider.name}</Text>
        {provider.verified && <Text style={{ color: COLORS.verified, fontSize: 13 }}>✓</Text>}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
        <Text style={styles.searchCardMeta}>{provider.category}</Text>
        <Text style={styles.dot}>•</Text>
        <Text style={styles.searchCardMeta}>{provider.location}</Text>
        <Text style={styles.dot}>•</Text>
        <Text style={styles.ratingSmall}>★ {provider.rating}</Text>
      </View>
      {provider.topRated && (
        <View style={styles.topRatedRow}>
          <Badge label="Top-Rated" type="topRated" />
        </View>
      )}
      <Text style={styles.lastSeen}>Last Seen {provider.lastSeen}</Text>
    </View>
    <TouchableOpacity style={styles.viewProfileBtn} onPress={onPress}>
      <Text style={styles.viewProfileText}>View Profile</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginRight: 6,
  },
  badgeText: { fontSize: 11, fontWeight: '500' },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarText: { color: '#fff', fontWeight: '700' },
  onlineIndicator: {
    position: 'absolute',
    backgroundColor: '#22C55E',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.verified,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerCardInner: { position: 'relative', marginBottom: 8 },
  providerCard: {
    flex: 1,
    backgroundColor: COLORS.backgroundGray,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginRight: 12,
  },
  providerName: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center' },
  providerCat: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  starIcon: { color: COLORS.star, fontSize: 13 },
  ratingText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary, marginLeft: 2 },
  reviewCount: { fontSize: 11, color: COLORS.textSecondary },
  searchCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  searchCardInfo: { flex: 1, marginLeft: 12 },
  searchCardName: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  searchCardMeta: { fontSize: 12, color: COLORS.textSecondary },
  dot: { color: COLORS.textMuted, fontSize: 12 },
  ratingSmall: { fontSize: 12, color: COLORS.star, fontWeight: '600' },
  topRatedRow: { flexDirection: 'row', marginTop: 4 },
  lastSeen: { fontSize: 10, color: COLORS.textMuted, marginTop: 4 },
  viewProfileBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    alignSelf: 'center',
    marginLeft: 8,
  },
  viewProfileText: { color: '#fff', fontSize: 11, fontWeight: '600' },
});
