// src/screens/ProfileScreen.js
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, StatusBar, Modal,
  FlatList, Dimensions
} from 'react-native';
import { COLORS, providers } from '../data/staticData';
import { Badge, ProviderAvatar, StarRating } from '../components/SharedComponents';

const { width } = Dimensions.get('window');

// Price List Modal
const PriceListModal = ({ visible, onClose, priceList }) => (
  <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
    <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
      <View style={styles.modalSheet}>
        <View style={styles.modalHandle} />
        <Text style={styles.modalTitle}>Price List</Text>
        {priceList?.map((item, idx) => (
          <View key={idx} style={styles.priceRow}>
            <Text style={styles.priceService}>{item.service}</Text>
            <Text style={styles.priceAmount}>{item.price}</Text>
          </View>
        ))}
        <Text style={styles.priceDisclaimer}>
          Final pricing depends on specific job details, materials required, and complexity of the task.
        </Text>
      </View>
    </TouchableOpacity>
  </Modal>
);

// About Tab
const AboutTab = ({ provider }) => (
  <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
    <Text style={styles.tabSectionTitle}>About</Text>
    <Text style={styles.aboutText}>{provider.about}</Text>

    <Text style={[styles.tabSectionTitle, { marginTop: 20 }]}>Skills</Text>
    <View style={styles.skillsRow}>
      {provider.skills?.map((skill, i) => (
        <View key={i} style={styles.skillChip}>
          <Text style={styles.skillText}>{skill}</Text>
        </View>
      ))}
    </View>

    <Text style={[styles.tabSectionTitle, { marginTop: 20 }]}>Verifications</Text>
    <View style={styles.verificationsRow}>
      {provider.verifications?.map((v, i) => (
        <View key={i} style={styles.verificationChip}>
          <Text style={styles.verificationText}>{v}</Text>
        </View>
      ))}
    </View>
    <View style={{ height: 120 }} />
  </ScrollView>
);

// Photos Tab
const PhotosTab = ({ provider }) => (
  <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
    <View style={styles.photosGrid}>
      {(provider.photos || [null, null, null, null, null, null]).map((_, idx) => (
        <View key={idx} style={styles.photoPlaceholder}>
          <Text style={styles.photoIcon}>🖼️</Text>
        </View>
      ))}
    </View>
    <View style={{ height: 120 }} />
  </ScrollView>
);

// Reviews Tab
const ReviewsTab = ({ provider }) => {
  const reviewList = Array.isArray(provider.reviews) && typeof provider.reviews[0] === 'object'
    ? provider.reviews
    : [];

  return (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.tabSectionTitle}>Reviews</Text>
      {reviewList.map((review) => (
        <View key={review.id} style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewerAvatar}>
              <Text style={styles.reviewerInitials}>{review.initials}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.reviewerName}>{review.name}</Text>
              <StarRating rating={review.rating} size={13} />
            </View>
            <Text style={styles.reviewDate}>{review.date}</Text>
          </View>
          <Text style={styles.reviewComment}>{review.comment}</Text>
        </View>
      ))}
      <View style={{ height: 120 }} />
    </ScrollView>
  );
};

// Availability Tab
const AvailabilityTab = ({ provider }) => (
  <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
    <View style={styles.availabilityCard}>
      <Text style={styles.clockIcon}>🕐</Text>
      <View style={{ marginLeft: 14 }}>
        <Text style={styles.availDays}>{provider.availability?.days}</Text>
        <Text style={styles.availHours}>{provider.availability?.hours}</Text>
      </View>
    </View>
    <View style={{ height: 120 }} />
  </ScrollView>
);

const TABS = ['About', 'Photos', 'Reviews', 'Availability'];

const ProfileScreen = ({ navigation, route }) => {
  const { providerId } = route.params || {};
  const provider = providers.find((p) => p.id === providerId) || providers[1];
  const [activeTab, setActiveTab] = useState('About');
  const [priceModalVisible, setPriceModalVisible] = useState(false);

  const reviewCount = provider.reviewCount
    ?? (typeof provider.reviews === 'string' ? provider.reviews : provider.reviews?.length);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <PriceListModal
        visible={priceModalVisible}
        onClose={() => setPriceModalVisible(false)}
        priceList={provider.priceList}
      />

      {/* Top nav */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreBtn}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Cover + Avatar */}
      <View style={styles.coverArea}>
        <View style={styles.coverPlaceholder} />
        <View style={styles.avatarArea}>
          <ProviderAvatar name={provider.name} size={72} />
          <View style={styles.contactIcons}>
            <TouchableOpacity style={styles.contactBtn}>
              <Text style={styles.contactIcon}>📞</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactBtn}>
              <Text style={styles.contactIcon}>💬</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Provider Info */}
      <View style={styles.infoSection}>
        <View style={styles.nameRow}>
          <Text style={styles.providerName}>{provider.name}</Text>
          <Text style={styles.ratingBadge}>★ {provider.rating} ({reviewCount} Reviews)</Text>
        </View>
        <View style={styles.badgesRow}>
          {provider.topRated && <Badge label="Top-Rated" type="topRated" />}
          {provider.fastResponder && <Badge label="Fast Responder" type="fastResponder" />}
        </View>
        <Text style={styles.subCat}>{provider.subCategory || provider.category}</Text>
        <View style={styles.locationRow}>
          <Text style={styles.locationPin}>📍</Text>
          <Text style={styles.locationText}>{provider.locationArea || provider.location}</Text>
        </View>
        <View style={styles.priceRow2}>
          <Text style={styles.fromPrice}>From {provider.fromPrice}</Text>
          <TouchableOpacity onPress={() => setPriceModalVisible(true)}>
            <Text style={styles.seePriceList}>See Price List</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{provider.jobsCompleted}</Text>
            <Text style={styles.statLabel}>Jobs Completed</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{provider.experience}</Text>
            <Text style={styles.statLabel}>Experience</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{provider.responseTime}</Text>
            <Text style={styles.statLabel}>Response Time</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabBar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={styles.tabItem}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelActive]}>{tab}</Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      <View style={styles.tabContentContainer}>
        {activeTab === 'About' && <AboutTab provider={provider} />}
        {activeTab === 'Photos' && <PhotosTab provider={provider} />}
        {activeTab === 'Reviews' && <ReviewsTab provider={provider} />}
        {activeTab === 'Availability' && <AvailabilityTab provider={provider} />}
      </View>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.scheduleBtn}>
          <Text style={styles.scheduleBtnText}>Schedule Booking</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bookNowBtn}>
          <Text style={styles.bookNowText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topNav: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 28, color: COLORS.textPrimary, lineHeight: 32 },
  moreBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  moreIcon: { fontSize: 22, color: COLORS.textPrimary },
  coverArea: { marginBottom: 8 },
  coverPlaceholder: {
    height: 120, backgroundColor: COLORS.backgroundGray,
    borderRadius: 0,
  },
  avatarArea: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-end', paddingHorizontal: 16,
    marginTop: -36,
  },
  contactIcons: { flexDirection: 'row', gap: 10, marginBottom: 4 },
  contactBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: COLORS.backgroundGray,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: COLORS.border,
  },
  contactIcon: { fontSize: 18 },
  infoSection: { paddingHorizontal: 16, paddingBottom: 12 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 },
  providerName: { fontSize: 18, fontWeight: '800', color: COLORS.textPrimary, flex: 1 },
  ratingBadge: { fontSize: 12, color: COLORS.star, fontWeight: '600', marginTop: 3 },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6 },
  subCat: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 4 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  locationPin: { fontSize: 13 },
  locationText: { fontSize: 13, color: COLORS.textSecondary, marginLeft: 4 },
  priceRow2: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  fromPrice: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  seePriceList: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  statsRow: {
    flexDirection: 'row', backgroundColor: COLORS.backgroundGray,
    borderRadius: 12, padding: 14, justifyContent: 'space-around',
  },
  stat: { alignItems: 'center', flex: 1 },
  statValue: { fontSize: 16, fontWeight: '800', color: COLORS.textPrimary },
  statLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2, textAlign: 'center' },
  statDivider: { width: 1, backgroundColor: COLORS.border },
  tabBar: {
    flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: COLORS.border,
    paddingHorizontal: 16,
  },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12, position: 'relative' },
  tabLabel: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '500' },
  tabLabelActive: { color: COLORS.primary, fontWeight: '700' },
  tabIndicator: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 2.5, backgroundColor: COLORS.primary, borderRadius: 2,
  },
  tabContentContainer: { flex: 1 },
  tabContent: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  tabSectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 10 },
  aboutText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
  skillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  skillChip: {
    paddingHorizontal: 12, paddingVertical: 6,
    backgroundColor: COLORS.backgroundGray, borderRadius: 20,
    borderWidth: 1, borderColor: COLORS.border,
  },
  skillText: { fontSize: 12, color: COLORS.textSecondary },
  verificationsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  verificationChip: {
    paddingHorizontal: 10, paddingVertical: 5,
    backgroundColor: '#EEF2FF', borderRadius: 20,
  },
  verificationText: { fontSize: 11, color: '#3730A3', fontWeight: '500' },
  photosGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 8,
  },
  photoPlaceholder: {
    width: (width - 48) / 3, height: (width - 48) / 3,
    backgroundColor: COLORS.backgroundGray, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  photoIcon: { fontSize: 28 },
  reviewCard: {
    marginBottom: 16, paddingBottom: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  reviewerAvatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
  },
  reviewerInitials: { color: '#fff', fontSize: 13, fontWeight: '700' },
  reviewerName: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 3 },
  reviewDate: { fontSize: 11, color: COLORS.textMuted },
  reviewComment: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19 },
  availabilityCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.backgroundGray, borderRadius: 14, padding: 16,
  },
  clockIcon: { fontSize: 28 },
  availDays: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  availHours: { fontSize: 13, color: COLORS.textSecondary },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', gap: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  scheduleBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 12,
    borderWidth: 2, borderColor: COLORS.textPrimary,
    alignItems: 'center', justifyContent: 'center',
  },
  scheduleBtnText: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  bookNowBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 12,
    backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center',
  },
  bookNowText: { fontSize: 14, fontWeight: '700', color: '#fff' },

  // Modal
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 24, paddingTop: 16,
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: COLORS.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: 16,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 16, textAlign: 'center' },
  priceRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  priceService: { fontSize: 14, color: COLORS.textPrimary },
  priceAmount: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  priceDisclaimer: { fontSize: 11, color: COLORS.textSecondary, marginTop: 16, lineHeight: 17 },
});

export default ProfileScreen;
