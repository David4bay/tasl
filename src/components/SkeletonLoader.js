// src/components/SkeletonLoader.js
import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS } from '../data/staticData';

const SkeletonBox = ({ width, height, borderRadius = 8, style }) => {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  const opacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: COLORS.skeletonBase,
          opacity,
        },
        style,
      ]}
    />
  );
};

export const HomeSkeleton = () => (
  <View style={styles.skeletonContainer}>
    {/* Header */}
    <View style={styles.skeletonHeader}>
      <View>
        <SkeletonBox width={80} height={12} borderRadius={6} style={{ marginBottom: 6 }} />
        <SkeletonBox width={120} height={16} borderRadius={6} />
      </View>
      <SkeletonBox width={40} height={40} borderRadius={20} />
    </View>

    {/* Search bar */}
    <SkeletonBox width="100%" height={44} borderRadius={10} style={{ marginBottom: 16 }} />

    {/* Banner */}
    <SkeletonBox width="100%" height={80} borderRadius={12} style={{ marginBottom: 20 }} />

    {/* Categories title */}
    <SkeletonBox width={100} height={14} borderRadius={6} style={{ marginBottom: 14 }} />

    {/* Category grid */}
    <View style={styles.skeletonGrid}>
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <View key={i} style={styles.skeletonCatItem}>
          <SkeletonBox width={44} height={44} borderRadius={10} style={{ marginBottom: 6 }} />
          <SkeletonBox width={50} height={10} borderRadius={5} />
        </View>
      ))}
    </View>

    {/* Featured providers */}
    <SkeletonBox width={130} height={14} borderRadius={6} style={{ marginBottom: 14, marginTop: 20 }} />
    <View style={styles.skeletonProviders}>
      {[1, 2].map((i) => (
        <View key={i} style={styles.skeletonProviderCard}>
          <SkeletonBox width={60} height={60} borderRadius={30} style={{ marginBottom: 8 }} />
          <SkeletonBox width={80} height={12} borderRadius={5} style={{ marginBottom: 4 }} />
          <SkeletonBox width={60} height={10} borderRadius={5} style={{ marginBottom: 6 }} />
          <SkeletonBox width={80} height={10} borderRadius={5} />
        </View>
      ))}
    </View>
  </View>
);

export const SearchResultSkeleton = () => (
  <View style={{ paddingHorizontal: 16, paddingTop: 10 }}>
    {[1, 2, 3, 4].map((i) => (
      <View key={i} style={styles.skeletonResultCard}>
        <SkeletonBox width={48} height={48} borderRadius={24} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <SkeletonBox width={120} height={13} borderRadius={5} style={{ marginBottom: 6 }} />
          <SkeletonBox width={160} height={11} borderRadius={5} style={{ marginBottom: 6 }} />
          <SkeletonBox width={100} height={11} borderRadius={5} />
        </View>
        <SkeletonBox width={80} height={32} borderRadius={16} />
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  skeletonContainer: { paddingHorizontal: 16, paddingTop: 10 },
  skeletonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  skeletonCatItem: {
    width: '22%',
    alignItems: 'center',
  },
  skeletonProviders: {
    flexDirection: 'row',
    gap: 12,
  },
  skeletonProviderCard: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  skeletonResultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
});

export default SkeletonBox;
