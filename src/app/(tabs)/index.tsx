import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
      <SafeAreaView style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.logo}>NovaBank</Text>

          <Text style={styles.subtitle}>
            AI-powered banking & crypto platform
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.balanceLabel}>
            Total Balance
          </Text>

          <Text style={styles.balance}>
            $24,580.42
          </Text>

          <View style={styles.cryptoRow}>
            <View style={styles.cryptoCard}>
              <Text style={styles.cryptoName}>BTC</Text>
              <Text style={styles.cryptoValue}>0.248 BTC</Text>
            </View>

            <View style={styles.cryptoCard}>
              <Text style={styles.cryptoName}>ETH</Text>
              <Text style={styles.cryptoValue}>3.12 ETH</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.buttonText}>Send Money</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.buttonText}>AI Insights</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingHorizontal: 20,
    paddingTop: 70,
  },

  header: {
    marginBottom: 40,
  },

  logo: {
    fontSize: 36,
    fontWeight: '700',
    color: 'white',
  },

  subtitle: {
    marginTop: 10,
    color: '#94A3B8',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 24,
  },

  balanceLabel: {
    color: '#94A3B8',
    fontSize: 16,
  },

  balance: {
    color: 'white',
    fontSize: 42,
    fontWeight: '700',
    marginTop: 12,
  },

  cryptoRow: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 12,
  },

  cryptoCard: {
    flex: 1,
    backgroundColor: '#334155',
    padding: 16,
    borderRadius: 18,
  },

  cryptoName: {
    color: '#CBD5E1',
    fontSize: 14,
  },

  cryptoValue: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
  },

  buttons: {
    marginTop: 30,
    gap: 16,
  },

  primaryButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
  },

  secondaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});