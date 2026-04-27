export interface BoundingBox {
  x: number;      // 0 to 1 (normalized to width)
  y: number;      // 0 to 1 (normalized to height)
  width: number;  // 0 to 1 (normalized to width)
  height: number; // 0 to 1 (normalized to height)
}

export interface DetectionResult {
  id: string;
  className: string;
  confidence: number;
  boundingBox: BoundingBox;
}

export interface DetectionService {
  initialize(): Promise<void>;
  detect(frameData: any): Promise<DetectionResult[]>;
  dispose(): Promise<void>;
}
