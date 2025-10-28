import { MemoryFrame, PageTableEntry } from "../types";

export class FIFO {
  selectVictim(frames: MemoryFrame[]): number {
    // Find the oldest frame (lowest loadTime)
    let oldestFrame = frames[0];
    let oldestIndex = 0;

    for (let i = 1; i < frames.length; i++) {
      if (frames[i].pageNumber !== null && frames[i].loadTime < oldestFrame.loadTime) {
        oldestFrame = frames[i];
        oldestIndex = i;
      }
    }

    return oldestIndex;
  }

  getName(): string {
    return "FIFO";
  }

  getDescription(): string {
    return "First In, First Out - Evicts the oldest loaded page";
  }
}
