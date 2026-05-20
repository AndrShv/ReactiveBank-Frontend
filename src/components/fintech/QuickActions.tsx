import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { quickActions } from '@/src/constants/finance-data';
import { palette, radii } from '@/src/theme/tokens';

function ActionButton({ action }: { action: (typeof quickActions)[number] }) {
  const pressed = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value }],
  }));

  return (
    <Animated.View style={[styles.item, animatedStyle]}>
      <Pressable
        onPressIn={() => {
          pressed.value = withSpring(0.95);
        }}
        onPressOut={() => {
          pressed.value = withSpring(1);
        }}>
        <View style={[styles.iconWrap, { shadowColor: action.color }]}>
          <Ionicons name={action.icon} size={22} color={action.color} />
        </View>
        <Text style={styles.label}>{action.label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export function QuickActions() {
  return (
    <View style={styles.row}>
      {quickActions.map((action) => (
        <ActionButton action={action} key={action.label} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  iconWrap: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: radii.md,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    shadowOpacity: 0.32,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  label: {
    marginTop: 9,
    color: palette.textSoft,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
  },
});
