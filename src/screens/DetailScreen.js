import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  BORDER_RADIUS,
  COLORS,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function DetailScreen({ route }) {
  const { metal, data } = route.params;

  const priceChange = (data.price - data.open).toFixed(2);
  const percentChange = ((priceChange / data.open) * 100).toFixed(2);
  const isPositive = priceChange >= 0;

  const InfoCard = ({ label, value, highlight = false }) => (
    <View style={styles.infoCard}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, highlight && styles.infoValueHighlight]}>
        {value}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header with gradient */}
      <LinearGradient
        colors={[metal.color + 'DD', metal.color + '88']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.icon}>{metal.icon || '💰'}</Text>
          <Text style={styles.metalName}>{metal.name}</Text>
          <Text style={styles.purity}>{metal.purity}</Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Current Price Card */}
        <View style={styles.priceCard}>
          <Text style={styles.priceLabel}>Current Price</Text>
          <View style={styles.priceRow}>
            <Text style={styles.currencySymbol}>₹</Text>
            <Text style={styles.currentPrice}>{data.price}</Text>
          </View>
          <View
            style={[
              styles.changeBadge,
              isPositive
                ? styles.changeBadgePositive
                : styles.changeBadgeNegative,
            ]}
          >
            <Text
              style={[
                styles.changeText,
                { color: isPositive ? COLORS.success : COLORS.error },
              ]}
            >
              {isPositive ? '↑' : '↓'} ₹{Math.abs(priceChange)} ({percentChange}
              %)
            </Text>
          </View>
        </View>

        {/* Price Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Details</Text>
          <View style={styles.grid}>
            <InfoCard label="Opening Price" value={`₹${data.open}`} />
            <InfoCard label="Closing Price" value={`₹${data.close}`} />
            <InfoCard
              label="High"
              value={`₹${(parseFloat(data.price) + 50).toFixed(2)}`}
            />
            <InfoCard
              label="Low"
              value={`₹${(parseFloat(data.price) - 50).toFixed(2)}`}
            />
          </View>
        </View>

        {/* Market Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Market Information</Text>
          <View style={styles.marketCard}>
            <View style={styles.marketRow}>
              <Text style={styles.marketLabel}>Last Updated</Text>
              <Text style={styles.marketValue}>{data.time}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.marketRow}>
              <Text style={styles.marketLabel}>Trade Date</Text>
              <Text style={styles.marketValue}>{data.date}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.marketRow}>
              <Text style={styles.marketLabel}>Currency</Text>
              <Text style={styles.marketValue}>INR (₹)</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.marketRow}>
              <Text style={styles.marketLabel}>Market Status</Text>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Live</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.disclaimerCard}>
          <Text style={styles.disclaimerTitle}>ℹ️ Note</Text>
          <Text style={styles.disclaimerText}>
            Prices are indicative and may vary based on market conditions.
            Please verify with your dealer before making any transactions.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    ...SHADOWS.lg,
  },
  headerContent: {
    alignItems: 'center',
  },
  icon: {
    fontSize: 64,
    marginBottom: SPACING.sm,
  },
  metalName: {
    ...TYPOGRAPHY.h1,
    color: COLORS.surface,
    marginBottom: 4,
  },
  purity: {
    ...TYPOGRAPHY.body1,
    color: COLORS.surface,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
  },
  priceCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
    alignItems: 'center',
    marginBottom: SPACING.md,
    marginTop: -SPACING.lg,
  },
  priceLabel: {
    ...TYPOGRAPHY.body2,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: SPACING.md,
  },
  currencySymbol: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textSecondary,
    marginRight: 8,
  },
  currentPrice: {
    fontSize: 48,
    fontWeight: '700',
    color: COLORS.text,
  },
  changeBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  changeBadgePositive: {
    backgroundColor: COLORS.success + '15',
  },
  changeBadgeNegative: {
    backgroundColor: COLORS.error + '15',
  },
  changeText: {
    ...TYPOGRAPHY.body1,
    fontWeight: '600',
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.xs,
  },
  infoCard: {
    width: (width - SPACING.md * 2 - SPACING.xs * 4) / 2,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    margin: SPACING.xs,
    ...SHADOWS.sm,
  },
  infoLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  infoValue: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
    fontWeight: '600',
  },
  infoValueHighlight: {
    color: COLORS.primary,
  },
  marketCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  marketRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  marketLabel: {
    ...TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
  },
  marketValue: {
    ...TYPOGRAPHY.body1,
    color: COLORS.text,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: SPACING.xs,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success + '15',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },
  statusText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.success,
    fontWeight: '600',
  },
  disclaimerCard: {
    backgroundColor: COLORS.info + '10',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.info,
    marginBottom: SPACING.xl,
  },
  disclaimerTitle: {
    ...TYPOGRAPHY.body1,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  disclaimerText: {
    ...TYPOGRAPHY.body2,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});
