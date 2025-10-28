export type Algorithm = "FIFO" | "LRU" | "OPT" | "AI";

export interface PageTableEntry {
  virtualPage: number;
  valid: boolean;
  frameNumber: number | null;
  lastAccessed?: number;
  loadTime?: number;
}

export interface MemoryFrame {
  frameNumber: number;
  pageNumber: number | null;
  loadTime: number;
}

export interface SimulationState {
  referenceString: number[];
  currentIndex: number;
  frames: MemoryFrame[];
  pageTable: PageTableEntry[];
  pageFaults: number;
  pageHits: number;
  algorithm: Algorithm;
  isPlaying: boolean;
  speed: number;
}

export interface PatternAnalysis {
  type: "temporal" | "spatial" | "cyclic" | "random";
  confidence: number;
  recommendation: Algorithm;
  reasoning: string;
}

export interface SimulationMetrics {
  totalAccesses: number;
  pageFaults: number;
  pageHits: number;
  faultRate: number;
  hitRate: number;
  efficiency: number;
}
