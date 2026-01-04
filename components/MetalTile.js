import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ActivityIndicator, Text, View } from 'react-native-web';
import { BORDER_RADIUS, COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';
import { fetchMetalPrice } from '../src/services/api';

export default function MetalTile({ metal }) {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchMetalPrice(metal.symbol, metal.currency)
      .then(setData)
      .catch((err) => {
        console.error('Failed to load metal price', metal.symbol, err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [metal.symbol, metal.currency]);

  const handlePress = () => {
    router.push({
      pathname: '/detail',
      params: { metal: JSON.stringify(metal) },
    });
  };

  if (loading) {
    return (
      <View style={styles.card}>
        <ActivityIndicator size="small" color={COLORS.text} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.card}>
        <Text style={styles.metalName}>{metal.name}</Text>
        <Text style={styles.error}>Unable to load</Text>
        <Text style={styles.errorHint}>Check API key / network</Text>
      </View>
    );
  }

  const priceChange = data.price - data.open;
  const isPositive = priceChange >= 0;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.metalName}>{metal.name}</Text>
          <Text style={styles.purity}>{metal.purity}</Text>
        </View>
        <Text style={[styles.change, { opacity: isPositive ? 1 : 0.6 }]}>
          {isPositive ? '+' : ''}
          {priceChange.toFixed(2)}
        </Text>
      </View>

      <Text style={styles.price}>
        {data.currencySymbol}
        {data.price.toFixed(2)}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Open {data.currencySymbol}
          {data.open.toFixed(2)}
        </Text>
        <Text style={styles.footerText}>•</Text>
        <Text style={styles.footerText}>{data.time}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    marginBottom: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  metalName: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
    marginBottom: 2,
  },
  purity: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  change: {
    ...TYPOGRAPHY.body2,
    color: COLORS.text,
    fontWeight: '500',
  },
  price: {
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  footer: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  footerText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textLight,
  },
  error: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  errorHint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});
