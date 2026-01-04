import { BORDER_RADIUS, COLORS, SPACING, TYPOGRAPHY } from '@/constants/theme';
import { fetchMetalPrice } from '@/src/services/api';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
const { width } = Dimensions.get('window');
export default function DetailScreen() {
  const params = useLocalSearchParams();
  const metal = params.metal ? JSON.parse(params.metal as string) : null;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (metal) {
      fetchMetalPrice(metal.symbol, metal.currency)
        .then(setData)
        .catch((err) => {
          console.error('Failed to load metal detail', metal.symbol, err);
        })
        .finally(() => setLoading(false));
    }
  }, [metal]);
  if (!metal || loading) {
    return (
      <View style={styles.container}>
        {' '}
        <Stack.Screen
          options={{
            title: 'Loading...',
            headerStyle: { backgroundColor: COLORS.background },
            headerTintColor: COLORS.text,
          }}
        />{' '}
        <Text style={styles.loadingText}>Loading...</Text>{' '}
      </View>
    );
  }
  if (!data) {
    return (
      <View style={styles.container}>
        {' '}
        <Stack.Screen
          options={{
            title: metal.name,
            headerStyle: { backgroundColor: COLORS.background },
            headerTintColor: COLORS.text,
          }}
        />{' '}
        <Text style={styles.errorText}>Unable to load data</Text>{' '}
      </View>
    );
  }
  const priceChange = data.price - data.open;
  const percentChange = data.open ? (priceChange / data.open) * 100 : 0;
  const isPositive = priceChange >= 0;
  const currencySymbol = data.currencySymbol || '';
  return (
    <View style={styles.container}>
      {' '}
      <Stack.Screen
        options={{
          title: metal.name,
          headerStyle: { backgroundColor: COLORS.background },
          headerTintColor: COLORS.text,
          headerShadowVisible: false,
        }}
      />{' '}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {' '}
        {/* Price Section */}{' '}
        <View style={styles.priceSection}>
          {' '}
          <Text style={styles.purity}>{metal.purity}</Text>{' '}
          <View style={styles.priceRow}>
            {' '}
            <Text style={styles.currentPrice}>
              {currencySymbol}
              {data.price.toFixed(2)}
            </Text>{' '}
            <Text style={[styles.change, { opacity: isPositive ? 1 : 0.6 }]}>
              {' '}
              {isPositive ? '+' : ''}
              {priceChange.toFixed(2)} ({percentChange.toFixed(2)}%){' '}
            </Text>{' '}
          </View>{' '}
        </View>{' '}
        {/* Price Details */}{' '}
        <View style={styles.section}>
          {' '}
          <View style={styles.row}>
            {' '}
            <Text style={styles.label}>Today's Open</Text>{' '}
            <Text style={styles.value}>
              {currencySymbol}
              {data.open.toFixed(2)}
            </Text>{' '}
          </View>{' '}
          <View style={styles.divider} />{' '}
          <View style={styles.row}>
            {' '}
            <Text style={styles.label}>Today's Close</Text>{' '}
            <Text style={styles.value}>
              {currencySymbol}
              {data.close.toFixed(2)}
            </Text>{' '}
          </View>{' '}
          <View style={styles.divider} />{' '}
          <View style={styles.row}>
            {' '}
            <Text style={styles.label}>Previous Close</Text>{' '}
            <Text style={styles.value}>
              {currencySymbol}
              {(data.close - 25).toFixed(2)}
            </Text>{' '}
          </View>{' '}
        </View>{' '}
        {/* Market Info */}{' '}
        <View style={styles.section}>
          {' '}
          <View style={styles.row}>
            {' '}
            <Text style={styles.label}>Last Updated</Text>{' '}
            <Text style={styles.value}>{data.time}</Text>{' '}
          </View>{' '}
          <View style={styles.divider} />{' '}
          <View style={styles.row}>
            {' '}
            <Text style={styles.label}>Date</Text>{' '}
            <Text style={styles.value}>{data.date}</Text>{' '}
          </View>{' '}
        </View>{' '}
      </ScrollView>{' '}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollView: { flex: 1 },
  content: { padding: SPACING.md },
  priceSection: {
    paddingVertical: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  purity: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: SPACING.md },
  currentPrice: { ...TYPOGRAPHY.h1, fontSize: 36, color: COLORS.text },
  change: { ...TYPOGRAPHY.body1, color: COLORS.text },
  section: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  label: { ...TYPOGRAPHY.body1, color: COLORS.textSecondary },
  value: { ...TYPOGRAPHY.body1, color: COLORS.text, fontWeight: '500' },
  divider: { height: 1, backgroundColor: COLORS.divider },
  loadingText: {
    ...TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  errorText: {
    ...TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
});
