import { DetectionService, DetectionResult } from '../../types/detection';

// Update this to your local machine's IP address if testing on a physical device
// Keep as localhost if testing on the web or emulator
const API_URL = 'http://192.168.0.114:8000';

export class ApiDetectionService implements DetectionService {
  private isInitialized = false;

  async initialize(): Promise<void> {
    try {
      // Ping the server to ensure it's up
      const response = await fetch(`${API_URL}/`);
      if (response.ok) {
        this.isInitialized = true;
      } else {
        console.warn('Backend server responded with error');
      }
    } catch (e) {
      console.warn('Could not connect to backend server. Make sure it is running on ' + API_URL);
      // We'll set it to true anyway so we can attempt detection later if it comes up
      this.isInitialized = true; 
    }
  }

  async detect(frameData: { base64: string }): Promise<DetectionResult[]> {
    if (!this.isInitialized) throw new Error('Service not initialized');
    if (!frameData || !frameData.base64) return [];

    try {
      const response = await fetch(`${API_URL}/detect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: frameData.base64,
        }),
      });

      if (!response.ok) {
        throw new Error('Detection failed');
      }

      const data = await response.json();
      return data.detections || [];
    } catch (e) {
      console.error('API Error:', e);
      return [];
    }
  }

  async dispose(): Promise<void> {
    this.isInitialized = false;
    return Promise.resolve();
  }
}

export const detectionService = new ApiDetectionService();
