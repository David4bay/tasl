// src/components/CustomTabBar.js
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { COLORS } from '../data/staticData';

const TabIcon = ({ name, focused }) => {
  const icons = {
    Home: focused ? '🏠' : '🏠',
    'My Jobs': focused ? '📋' : '📋',
    Messages: focused ? '💬' : '💬',
    Profile: focused ? '👤' : '👤',
  };
  return (
    <Text style={[styles.tabIcon, { opacity: focused ? 1 : 0.45 }]}>
      {icons[name] || '•'}
    </Text>
  );
};

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const tabs = state.routes;

  return (
    <View style={styles.container}>
      {tabs.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;
        const isCenter = route.name === 'Center';

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (isCenter) {
          return (
            <View key={route.key} style={styles.centerWrapper}>
              <TouchableOpacity style={styles.centerBtn} onPress={onPress} activeOpacity={0.85}>
                <Text style={styles.centerIcon}>+</Text>
              </TouchableOpacity>
            </View>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tabItem}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <TabIcon name={label} focused={isFocused} />
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>
              {label}
            </Text>
            {isFocused && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    height: Platform.OS === 'ios' ? 84 : 64,
    paddingBottom: Platform.OS === 'ios' ? 24 : 4,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
    alignItems: 'center',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: 2,
  },
  tabIcon: { fontSize: 22, marginBottom: 2 },
  tabLabel: {
    fontSize: 10.5,
    color: COLORS.textMuted,
    fontWeight: '500',
    marginTop: 1,
  },
  tabLabelFocused: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  activeIndicator: {
    position: 'absolute',
    top: -9,
    width: 24,
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  centerWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
  },
  centerBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 3,
    borderColor: '#fff',
  },
  centerIcon: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '300',
    lineHeight: 32,
    marginTop: -2,
  },
});

export default CustomTabBar;
