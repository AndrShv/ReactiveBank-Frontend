import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { HapticTab } from '@/src/components/haptic-tab';
import { palette, radii } from '@/src/theme/tokens';
import type { IconName } from '@/src/types/finance';

function TabIcon({ color, focused, name }: { color: string; focused: boolean; name: IconName }) {
  return (
    <View style={styles.iconShell}>
      <Ionicons name={name} size={23} color={color} />
      {focused ? <View style={styles.activeIndicator} /> : null}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: palette.cyan,
        tabBarInactiveTintColor: palette.textMuted,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabItem,
        tabBarBackground: () => (
          <BlurView tint="dark" intensity={48} experimentalBlurMethod="dimezisBlurView" style={StyleSheet.absoluteFill} />
        ),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="home" />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Markets',
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} name="pulse" />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 22,
    right: 22,
    bottom: 24,
    height: 72,
    overflow: 'hidden',
    borderRadius: radii.xl,
    borderTopWidth: 0,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: 'rgba(15, 23, 42, 0.74)',
    shadowColor: palette.cyan,
    shadowOpacity: 0.16,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  tabItem: {
    paddingTop: 10,
  },
  iconShell: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 1,
    width: 22,
    height: 3,
    borderRadius: 2,
    backgroundColor: palette.cyan,
  },
});
//npx expo start -c