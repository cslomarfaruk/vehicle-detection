import React from 'react';
import { View, Text, Switch, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSettingsStore } from '../src/core/store/settingsStore';
import { Colors, Typography, GlobalStyles, Spacing } from '../src/theme';

export default function SettingsScreen() {
  const {
    showBoxes, toggleShowBoxes,
    soundEnabled, toggleSound,
    vibrateEnabled, toggleVibrate,
    resetSettings
  } = useSettingsStore();

  return (
    <ScrollView style={GlobalStyles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detection Settings</Text>
        <View style={styles.settingItem}>
          <View>
            <Text style={Typography.body}>Show Bounding Boxes</Text>
            <Text style={Typography.caption}>Display boxes on detected vehicles</Text>
          </View>
          <Switch value={showBoxes} onValueChange={toggleShowBoxes} trackColor={{ true: Colors.primary }} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Alerts</Text>
        <View style={styles.settingItem}>
          <Text style={Typography.body}>Sound Effects</Text>
          <Switch value={soundEnabled} onValueChange={toggleSound} trackColor={{ true: Colors.primary }} />
        </View>
        <View style={styles.settingItem}>
          <Text style={Typography.body}>Vibration</Text>
          <Switch value={vibrateEnabled} onValueChange={toggleVibrate} trackColor={{ true: Colors.primary }} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Advanced</Text>
        <TouchableOpacity style={styles.dangerBtn} onPress={resetSettings}>
          <Text style={styles.dangerBtnText}>Reset to Defaults</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.primary,
    marginBottom: Spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  dangerBtn: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.error,
  },
  dangerBtnText: {
    color: Colors.error,
    fontWeight: 'bold',
  },
});
