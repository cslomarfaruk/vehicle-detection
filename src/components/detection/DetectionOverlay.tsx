import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { DetectionResult } from '../../types/detection';
import { detectionService } from '../../core/services/ApiDetectionService';
import { useSettingsStore } from '../../core/store/settingsStore';
import { Colors } from '../../theme';

interface Props {
  isActive: boolean;
  getFrame: () => Promise<string | undefined>;
}

export default function DetectionOverlay({ isActive, getFrame }: Props) {
  const [detections, setDetections] = useState<DetectionResult[]>([]);
  const { confidenceThreshold, showBoxes } = useSettingsStore();
  const isRunning = useRef(false);

  useEffect(() => {
    const initAndRun = async () => {
      try {
        await detectionService.initialize();
        isRunning.current = true;
        loop();
      } catch (e) {
        console.error('Failed to init detection service', e);
      }
    };

    const loop = async () => {
      if (!isRunning.current || !isActive) return;
      try {
        const base64 = await getFrame();
        if (base64) {
          const results = await detectionService.detect({ base64 });
          setDetections(results.filter(r => r.confidence >= confidenceThreshold));
        }
      } catch (e) {
        console.error(e);
      }
      
      if (isRunning.current) {
        // Decreased to 300ms for a more 'live' feel. 
        setTimeout(loop, 300);
      }
    };

    if (isActive) {
      initAndRun();
    } else {
      isRunning.current = false;
      setDetections([]);
    }

    return () => {
      isRunning.current = false;
    };
  }, [isActive, confidenceThreshold, getFrame]);

  if (!showBoxes || detections.length === 0) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {detections.map((det) => (
        <BoundingBoxView key={det.id} detection={det} />
      ))}
    </View>
  );
}

import type { DimensionValue } from 'react-native';

function BoundingBoxView({ detection }: { detection: DetectionResult }) {
  // We use absolute positioning based on percentages
  const left = `${(detection.boundingBox.x * 100).toFixed(2)}%` as DimensionValue;
  const top = `${(detection.boundingBox.y * 100).toFixed(2)}%` as DimensionValue;
  const width = `${(detection.boundingBox.width * 100).toFixed(2)}%` as DimensionValue;
  const height = `${(detection.boundingBox.height * 100).toFixed(2)}%` as DimensionValue;

  return (
    <View style={[styles.box, { left, top, width, height }]}>
      <View style={styles.labelContainer}>
        <Text style={styles.labelText}>
          {detection.className} {Math.round(detection.confidence * 100)}%
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: Colors.success,
    borderRadius: 4,
    backgroundColor: 'rgba(34, 197, 94, 0.1)', // Light green tint
  },
  labelContainer: {
    position: 'absolute',
    top: -24,
    left: -2, // align with border
    backgroundColor: Colors.success,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  labelText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
