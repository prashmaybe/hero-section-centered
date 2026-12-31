import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export interface HeroSectionCenteredProps {
  dark?: boolean;
  onDemoPress?: () => void;
  onFeaturesPress?: () => void;
}

export function HeroSectionCentered({
  dark = false,
  onDemoPress,
  onFeaturesPress,
}: HeroSectionCenteredProps) {
  return (
    <ScrollView contentContainerStyle={[styles.container, dark ? styles.bgDark : styles.bgLight]}>
      <View style={styles.nav}>
        <Text style={[styles.brand, dark ? styles.textDark : styles.textLight]}>
          Metric<Text style={styles.brandAccent}>Flow</Text>
        </Text>
        <Pressable accessibilityRole="button" style={styles.navBtn} onPress={onDemoPress}>
          <Text style={styles.btnText}>Get Started</Text>
        </Pressable>
      </View>

      <View style={styles.pill}>
        <View style={styles.newBadge}>
          <Text style={styles.newBadgeText}>New</Text>
        </View>
        <Text style={[styles.pillText, dark ? styles.textDark : styles.textLight]}>Watch An Ai Demo</Text>
      </View>

      <Text style={[styles.headline, dark ? styles.textDark : styles.textLight]}>
        Turn Data{'\n'}Into <Text style={styles.brandAccent}>Smart Decisions</Text>
      </Text>

      <Text style={[styles.subtitle, dark ? styles.mutedDark : styles.mutedLight]}>
        MetricFlow helps businesses visualize KPIs, forecast trends, and scale growth — all in one dashboard.
      </Text>

      <View style={styles.ctaRow}>
        <Pressable accessibilityRole="button" style={styles.primaryBtn} onPress={onDemoPress}>
          <Text style={styles.btnText}>Get a Demo</Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={styles.outlineBtn} onPress={onFeaturesPress}>
          <Text style={styles.outlineText}>See Features</Text>
        </Pressable>
      </View>

      <View style={[styles.kpiCard, dark ? styles.cardDark : styles.cardLight]}>
        <View style={styles.kpiHeader}>
          <Text style={[styles.kpiTitle, dark ? styles.textDark : styles.textLight]}>Forecast Overview</Text>
          <Text style={styles.kpiDelta}>+24%</Text>
        </View>
        {[
          { label: 'Conversion', value: '97%', color: '#22c55e', width: '97%' as const },
          { label: 'Retention', value: '81%', color: '#38bdf8', width: '81%' as const },
          { label: 'Expansion', value: '74%', color: '#f59e0b', width: '74%' as const },
          { label: 'Churn Risk', value: '25%', color: '#6366f1', width: '25%' as const },
        ].map((metric) => (
          <View key={metric.label} style={styles.metricRow}>
            <View style={styles.metricMeta}>
              <Text style={[styles.metricLabel, dark ? styles.mutedDark : styles.mutedLight]}>{metric.label}</Text>
              <Text style={[styles.metricVal, dark ? styles.textDark : styles.textLight]}>{metric.value}</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { backgroundColor: metric.color, width: metric.width }]} />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 18 },
  bgLight: { backgroundColor: '#ffffff' },
  bgDark: { backgroundColor: '#0b1120' },
  nav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { fontSize: 20, fontWeight: '700' },
  brandAccent: { color: '#7c6ee6' },
  navBtn: { backgroundColor: '#7c6ee6', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 4,
    paddingRight: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  newBadge: { backgroundColor: '#7c6ee6', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 },
  newBadgeText: { color: '#ffffff', fontSize: 11, fontWeight: '600' },
  pillText: { fontSize: 12, fontWeight: '500' },
  headline: { fontSize: 34, fontWeight: '800', lineHeight: 40 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  ctaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  primaryBtn: { backgroundColor: '#7c6ee6', paddingHorizontal: 22, paddingVertical: 12, borderRadius: 999 },
  outlineBtn: { borderWidth: 1, borderColor: '#7c6ee6', paddingHorizontal: 22, paddingVertical: 12, borderRadius: 999 },
  btnText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  outlineText: { color: '#7c6ee6', fontSize: 14, fontWeight: '600' },
  kpiCard: { borderRadius: 16, padding: 18, gap: 12 },
  cardLight: { backgroundColor: '#f8fafc' },
  cardDark: { backgroundColor: '#161b26' },
  kpiHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kpiTitle: { fontSize: 14, fontWeight: '600' },
  kpiDelta: { color: '#16a34a', fontSize: 12, fontWeight: '600' },
  metricRow: { gap: 4 },
  metricMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  metricLabel: { fontSize: 12 },
  metricVal: { fontSize: 12, fontWeight: '600' },
  track: { height: 7, backgroundColor: '#e5e7eb', borderRadius: 999, overflow: 'hidden' },
  fill: { height: 7, borderRadius: 999 },
  textLight: { color: '#111827' },
  textDark: { color: '#f7f8fb' },
  mutedLight: { color: '#6b7280' },
  mutedDark: { color: '#9ca3af' },
});

export default HeroSectionCentered;
