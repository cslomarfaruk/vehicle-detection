import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useHistoryStore } from '../src/core/store/historyStore';
import { Colors, Typography, GlobalStyles, Spacing } from '../src/theme';

export default function HistoryScreen() {
  const { items, clearHistory } = useHistoryStore();

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View>
        <Text style={Typography.h3}>{item.className}</Text>
        <Text style={Typography.caption}>
          {new Date(item.timestamp).toLocaleString()}
        </Text>
      </View>
      <View style={styles.confidenceBadge}>
        <Text style={styles.confidenceText}>
          {Math.round(item.confidence * 100)}%
        </Text>
      </View>
    </View>
  );

  return (
    <View style={GlobalStyles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={clearHistory} style={styles.clearBtn}>
          <Text style={styles.clearText}>Clear History</Text>
        </TouchableOpacity>
      </View>

      {items.length === 0 ? (
        <View style={[GlobalStyles.container, GlobalStyles.center]}>
          <Text style={Typography.bodySm}>No detections yet.</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: Spacing.lg }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: Spacing.md,
    alignItems: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  clearBtn: {
    padding: Spacing.sm,
  },
  clearText: {
    color: Colors.error,
    fontWeight: '600',
  },
  card: {
    ...GlobalStyles.card,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  confidenceBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 16,
  },
  confidenceText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
});
