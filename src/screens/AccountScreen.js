// src/screens/AccountScreen.js
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS } from '../data/staticData';

const MenuItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.menuIcon}>
      <Text style={styles.menuEmoji}>{icon}</Text>
    </View>
    <Text style={styles.menuLabel}>{label}</Text>
    <Text style={styles.menuChevron}>›</Text>
  </TouchableOpacity>
);

const AccountScreen = () => (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor="#fff" />
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      {/* User Card */}
      <View style={styles.userCard}>
        <View style={styles.userAvatar}>
          <Text style={styles.userInitial}>R</Text>
        </View>
        <View style={{ marginLeft: 14 }}>
          <Text style={styles.userName}>Rukky</Text>
          <Text style={styles.userEmail}>rukky@email.com</Text>
        </View>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>

      {/* Menu */}
      <View style={styles.menuSection}>
        <MenuItem icon="📋" label="My Bookings" />
        <MenuItem icon="💳" label="Payment Methods" />
        <MenuItem icon="🔔" label="Notifications" />
        <MenuItem icon="🔒" label="Privacy & Security" />
        <MenuItem icon="❓" label="Help & Support" />
        <MenuItem icon="⚙️" label="Settings" />
      </View>

      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 20, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.textPrimary },
  userCard: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 20,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  userAvatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  userInitial: { color: '#fff', fontSize: 22, fontWeight: '700' },
  userName: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  userEmail: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  editBtn: {
    marginLeft: 'auto', paddingHorizontal: 16, paddingVertical: 7,
    borderRadius: 8, borderWidth: 1.5, borderColor: COLORS.primary,
  },
  editText: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  menuSection: { paddingHorizontal: 20, paddingTop: 8 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  menuIcon: {
    width: 38, height: 38, borderRadius: 10,
    backgroundColor: COLORS.backgroundGray,
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  menuEmoji: { fontSize: 18 },
  menuLabel: { flex: 1, fontSize: 15, color: COLORS.textPrimary, fontWeight: '500' },
  menuChevron: { fontSize: 20, color: COLORS.textMuted },
  logoutBtn: {
    marginHorizontal: 20, marginTop: 24, marginBottom: 40,
    paddingVertical: 14, borderRadius: 12,
    borderWidth: 1.5, borderColor: '#EF4444',
    alignItems: 'center',
  },
  logoutText: { fontSize: 15, color: '#EF4444', fontWeight: '700' },
});

export default AccountScreen;
