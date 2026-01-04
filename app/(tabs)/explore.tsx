import { BORDER_RADIUS, COLORS, SPACING, TYPOGRAPHY } from '@/constants/theme';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  const metalInfo = [
    {
      title: 'Gold',
      description: 'Most popular precious metal for investment and jewelry.',
    },
    {
      title: 'Silver',
      description: 'Industrial metal with strong investment appeal.',
    },
    {
      title: 'Platinum',
      description: 'Rare metal used in automotive and jewelry industries.',
    },
    {
      title: 'Palladium (Pd)',
      description:
        'Critical for automotive catalytic converters, highly sought after.',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header with gradient */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>About</Text>
          <Text style={styles.headerSubtitle}>Metal Prices App</Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* App Description */}
        <View style={styles.descriptionCard}>
          <Text style={styles.appIcon}>💰</Text>
          <Text style={styles.descriptionTitle}>
            Your Precious Metal Companion
          </Text>
          <Text style={styles.descriptionText}>
            Stay informed with real-time precious metal prices. Track Gold,
            Silver, Platinum, and Palladium rates with our professional and
            intuitive interface.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureCard}>
                <Text style={styles.featureIcon}>{feature.icon}</Text>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>
                  {feature.description}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Metal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Metals We Track</Text>
          {metalInfo.map((metal, index) => (
            <View key={index} style={styles.infoCard}>
              <Text style={styles.infoTitle}>{metal.title}</Text>
              <Text style={styles.infoDescription}>{metal.description}</Text>
            </View>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.appInfoCard}>
          <View style={styles.appInfoRow}>
            <Text style={styles.appInfoLabel}>Version</Text>
            <Text style={styles.appInfoValue}>1.0.0</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.appInfoRow}>
            <Text style={styles.appInfoLabel}>Platform</Text>
            <Text style={styles.appInfoValue}>React Native</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.appInfoRow}>
            <Text style={styles.appInfoLabel}>Framework</Text>
            <Text style={styles.appInfoValue}>Expo</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Built with ❤️ for metal investors
          </Text>
          <Text style={styles.copyrightText}>© 2026 Metal Prices App</Text>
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
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    ...TYPOGRAPHY.h1,
    color: COLORS.text,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  descriptionCard: {
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  descriptionText: {
    ...TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.xs,
  },
  featureCard: {
    width: '47%',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    margin: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  featureTitle: {
    ...TYPOGRAPHY.body1,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  featureDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoTitle: {
    ...TYPOGRAPHY.body1,
    fontWeight: '500',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  infoDescription: {
    ...TYPOGRAPHY.body2,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  appInfoCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  appInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  appInfoLabel: {
    ...TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
  },
  appInfoValue: {
    ...TYPOGRAPHY.body1,
    color: COLORS.text,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  footerText: {
    ...TYPOGRAPHY.body2,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  copyrightText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textLight,
  },
});
