import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/src/theme/tokens';

type SectionHeaderProps = {
  title: string;
  action?: string;
};

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {action ? <Text style={styles.action}>{action}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    color: palette.text,
    fontSize: 19,
    fontWeight: '800',
  },
  action: {
    color: palette.cyan,
    fontSize: 13,
    fontWeight: '700',
  },
});
