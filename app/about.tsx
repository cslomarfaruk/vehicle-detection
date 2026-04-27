import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Typography, GlobalStyles, Spacing } from '../src/theme';

export default function AboutScreen() {
  return (
    <ScrollView style={GlobalStyles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>VD</Text>
        </View>
        <Text style={Typography.h2}>Vehicle Detection</Text>
        <Text style={Typography.bodySm}>Version 1.0.0</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How it works</Text>
        <Text style={Typography.body}>
          This app uses advanced AI computer vision to detect vehicles in real-time through your device's camera.
          Simply point your camera at traffic to see bounding boxes and classifications.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Supported Classes</Text>
        <View style={styles.tagsContainer}>
          {['Auto', 'Bike', 'Bus', 'CNG', 'Car', 'Truck'].map(c => (
            <View key={c} style={styles.tag}>
              <Text style={styles.tagText}>{c}</Text>
            </View>
          ))}
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy Note</Text>
        <Text style={Typography.body}>
          All detections currently run locally or are mocked. If using a remote API, frames are sent securely and not stored permanently.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    padding: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  logoText: {
    color: Colors.white,
    fontSize: 32,
    fontWeight: 'bold',
  },
  section: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
    color: Colors.primary,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 16,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagText: {
    color: Colors.text,
    fontWeight: '600',
  },
});
