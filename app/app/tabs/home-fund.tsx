import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Hero, { HeroCaption, HeroSublabel, HeroValue } from '../../components/ui/Hero';
import { Card, CardHead, Chip, LinkRow, Meter } from '../../components/ui/primitives';
import { hapticLight } from '../../lib/haptics';
import { TAB_BAR_CLEARANCE, Typography, Spacing, Radius } from '../../lib/theme';
import { createThemedStyles, useTheme } from '../../lib/themeContext';

const SAMPLE_SAVED = 8_420;
const SAMPLE_GOAL = 22_000;
const SAMPLE_MONTHLY_CONTRIBUTION = 200;
const SAMPLE_REMAINING = SAMPLE_GOAL - SAMPLE_SAVED;
const SAMPLE_MONTHS_TO_GOAL = Math.ceil(SAMPLE_REMAINING / SAMPLE_MONTHLY_CONTRIBUTION);
const SAMPLE_PROGRESS = SAMPLE_SAVED / SAMPLE_GOAL;

export default function HomeFundScreen() {
  const { colors } = useTheme();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + TAB_BAR_CLEARANCE }}
      >
        <Hero
          eyebrow="YOUR NEXT HOME"
          topBar={
            <View style={styles.topBar}>
              <Text style={styles.title}>Home fund</Text>
              <Chip label="CONCEPT PREVIEW" icon="flask-outline" tone="onDark" />
            </View>
          }
        >
          <HeroValue>$8,420</HeroValue>
          <HeroCaption>A sample fund toward a future down payment.</HeroCaption>
          <HeroSublabel>EXAMPLE FIGURES · NOT YOUR ACCOUNT BALANCE</HeroSublabel>
        </Hero>

        <View style={styles.content}>
          <View style={styles.notice} accessibilityRole="text">
            <Ionicons name="information-circle-outline" size={20} color={colors.accentInk} />
            <Text style={styles.noticeText}>
              This is a concept preview. No account is connected, and no money is moved,
              invested, or held here.
            </Text>
          </View>

          <Card>
            <CardHead
              title="Your next-home target"
              icon="flag-outline"
              right={<Chip label="EXAMPLE" tone="accent" />}
            />
            <View style={styles.goalSummary}>
              <Text style={styles.goalProgress}>{Math.round(SAMPLE_PROGRESS * 100)}%</Text>
              <Text style={styles.goalOf}>of a ${SAMPLE_GOAL.toLocaleString()} goal</Text>
            </View>
            <Meter value={SAMPLE_PROGRESS} height={8} />
            <View style={styles.goalFooter}>
              <View>
                <Text style={styles.goalAmount}>${SAMPLE_REMAINING.toLocaleString()}</Text>
                <Text style={styles.muted}>left to reach this sample goal</Text>
              </View>
              <Text style={styles.savedAmount}>${SAMPLE_SAVED.toLocaleString()} saved</Text>
            </View>
          </Card>

          <Card>
            <CardHead title="A sample savings pace" icon="calendar-outline" />
            <View style={styles.paceRow}>
              <View style={styles.paceStat}>
                <Text style={styles.paceValue}>$100</Text>
                <Text style={styles.paceLabel}>per payday</Text>
              </View>
              <View style={styles.paceDivider} />
              <View style={styles.paceStat}>
                <Text style={styles.paceValue}>$200</Text>
                <Text style={styles.paceLabel}>per month</Text>
              </View>
            </View>
            <Text style={styles.note}>
              At this example pace, the goal is about {SAMPLE_MONTHS_TO_GOAL} months away.
              Simple arithmetic only; no earnings, fees, or changes are included.
            </Text>
          </Card>

          <Card>
            <CardHead
              title="Purchase round-ups"
              icon="cart-outline"
              right={<Chip label="EXAMPLE" tone="accent" />}
            />
            <Text style={styles.bodyCopy}>
              In a future connected experience, spare change from eligible purchases could
              build toward your goal.
            </Text>
            <View style={styles.transaction}>
              <View style={styles.transactionIcon}>
                <Ionicons name="cafe-outline" size={18} color={colors.textSecondary} />
              </View>
              <View style={styles.transactionDetail}>
                <Text style={styles.transactionName}>Coffee · sample purchase</Text>
                <Text style={styles.muted}>$12.45 rounded to $13.00</Text>
              </View>
              <Text style={styles.roundUp}>+$0.55</Text>
            </View>
            <View style={styles.transaction}>
              <View style={styles.transactionIcon}>
                <Ionicons name="basket-outline" size={18} color={colors.textSecondary} />
              </View>
              <View style={styles.transactionDetail}>
                <Text style={styles.transactionName}>Groceries · sample purchase</Text>
                <Text style={styles.muted}>$27.30 rounded to $28.00</Text>
              </View>
              <Text style={styles.roundUp}>+$0.70</Text>
            </View>
            <View style={styles.roundUpTotal}>
              <Text style={styles.roundUpTotalLabel}>Example round-ups</Text>
              <Text style={styles.roundUpTotalValue}>$1.25</Text>
            </View>
          </Card>

          <LinkRow
            icon="pie-chart-outline"
            label="Review your monthly cash flow"
            sub="Explore the figures you already track in HELOC Hero"
            onPress={() => {
              hapticLight();
              router.push('/tabs/cashflow' as never);
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const useStyles = createThemedStyles(t => ({
  screen: { flex: 1, backgroundColor: t.colors.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing[2],
  },
  title: {
    color: t.colors.white,
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
  },
  content: {
    paddingHorizontal: Spacing[4],
    gap: Spacing[3],
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing[2],
    padding: Spacing[3],
    borderRadius: Radius.lg,
    backgroundColor: t.colors.mint50,
    borderWidth: 1,
    borderColor: t.colors.mint200,
  },
  noticeText: {
    flex: 1,
    color: t.colors.textPrimary,
    fontSize: Typography.sm,
    lineHeight: 20,
  },
  goalSummary: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing[1],
    marginBottom: Spacing[2],
  },
  goalProgress: {
    color: t.colors.textPrimary,
    fontSize: Typography['2xl'],
    fontWeight: Typography.extrabold,
  },
  goalOf: { color: t.colors.textSecondary, fontSize: Typography.sm },
  goalFooter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing[2],
    marginTop: Spacing[3],
  },
  goalAmount: {
    color: t.colors.textPrimary,
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
  },
  savedAmount: {
    color: t.colors.textSecondary,
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
  },
  muted: {
    color: t.colors.textMuted,
    fontSize: Typography.xs,
    lineHeight: 17,
  },
  paceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing[2],
    marginBottom: Spacing[3],
  },
  paceStat: { flex: 1, gap: Spacing[1] },
  paceValue: {
    color: t.colors.textPrimary,
    fontSize: Typography['2xl'],
    fontWeight: Typography.bold,
  },
  paceLabel: { color: t.colors.textSecondary, fontSize: Typography.sm },
  paceDivider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: t.colors.border,
    marginHorizontal: Spacing[4],
  },
  note: {
    color: t.colors.textMuted,
    fontSize: Typography.xs,
    lineHeight: 18,
  },
  bodyCopy: {
    color: t.colors.textSecondary,
    fontSize: Typography.sm,
    lineHeight: 20,
    marginBottom: Spacing[2],
  },
  transaction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
    minHeight: 56,
    borderTopWidth: 1,
    borderTopColor: t.colors.borderSubtle,
  },
  transactionIcon: {
    width: 34,
    height: 34,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: t.colors.gray50,
  },
  transactionDetail: { flex: 1, gap: 2 },
  transactionName: {
    color: t.colors.textPrimary,
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
  },
  roundUp: {
    color: t.colors.textSecondary,
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
  },
  roundUpTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: t.colors.borderSubtle,
    paddingTop: Spacing[3],
    marginTop: Spacing[1],
  },
  roundUpTotalLabel: {
    color: t.colors.textSecondary,
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
  },
  roundUpTotalValue: {
    color: t.colors.textPrimary,
    fontSize: Typography.sm,
    fontWeight: Typography.bold,
  },
}));
