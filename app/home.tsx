import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, GlobalStyles, Spacing } from '../src/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={GlobalStyles.container}>
      <View style={styles.header}>
        <Text style={Typography.h1}>Vehicle Detection</Text>
        <Text style={Typography.bodySm}>Real-time AI Analysis</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.mainCta}
          onPress={() => router.push('/camera')}
        >
          <Text style={styles.ctaText}>Start Detection</Text>
        </TouchableOpacity>

        <View style={styles.grid}>
          <TouchableOpacity
            style={[GlobalStyles.card, styles.gridItem]}
            onPress={() => router.push('/history')}
          >
            <Text style={Typography.h3}>History</Text>
            <Text style={Typography.bodySm}>View past detections</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[GlobalStyles.card, styles.gridItem]}
            onPress={() => router.push('/settings')}
          >
            <Text style={Typography.h3}>Settings</Text>
            <Text style={Typography.bodySm}>Preferences</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.aboutBtn}
          onPress={() => router.push('/about')}
        >
          <Text style={Typography.bodySm}>About & Help</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: Spacing.xl,
    paddingTop: Spacing.xxl + 20,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
  },
  mainCta: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: Spacing.xl,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  ctaText: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
  },
  gridItem: {
    flex: 1,
    marginHorizontal: Spacing.xs,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  aboutBtn: {
    alignItems: 'center',
    padding: Spacing.md,
  },
});
