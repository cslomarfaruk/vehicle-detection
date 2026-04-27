import { DetectionService, DetectionResult } from '../../types/detection';

const CLASSES = ['Auto', 'Bike', 'Bus', 'CNG', 'Car', 'Truck'];

export class MockDetectionService implements DetectionService {
  private isInitialized = false;

  async initialize(): Promise<void> {
    // Simulate model loading time
    return new Promise(resolve => setTimeout(() => {
      this.isInitialized = true;
      resolve();
    }, 1500));
  }

  async detect(frameData: any): Promise<DetectionResult[]> {
    if (!this.isInitialized) throw new Error('Service not initialized');

    // Simulate inference time
    await new Promise(resolve => setTimeout(resolve, 100));

    // Return 0 to 3 random detections
    const numDetections = Math.floor(Math.random() * 4);
    const results: DetectionResult[] = [];

    for (let i = 0; i < numDetections; i++) {
      const width = 0.2 + Math.random() * 0.3;
      const height = 0.2 + Math.random() * 0.3;
      
      results.push({
        id: Math.random().toString(36).substring(2, 9),
        className: CLASSES[Math.floor(Math.random() * CLASSES.length)],
        confidence: 0.5 + Math.random() * 0.49,
        boundingBox: {
          x: Math.random() * (1 - width),
          y: Math.random() * (1 - height),
          width,
          height,
        }
      });
    }

    return results;
  }

  async dispose(): Promise<void> {
    this.isInitialized = false;
    return Promise.resolve();
  }
}

export const detectionService = new MockDetectionService();
