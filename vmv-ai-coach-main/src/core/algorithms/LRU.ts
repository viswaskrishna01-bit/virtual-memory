import { MemoryFrame, PageTableEntry } from "../types";

export class LRU {
  selectVictim(frames: MemoryFrame[], pageTable: PageTableEntry[]): number {
    // Find the least recently used frame
    let lruFrame = frames[0];
    let lruIndex = 0;
    let lruTime = Infinity;

    for (let i = 0; i < frames.length; i++) {
      if (frames[i].pageNumber !== null) {
        const pageEntry = pageTable[frames[i].pageNumber];
        const lastAccess = pageEntry.lastAccessed || 0;
        
        if (lastAccess < lruTime) {
          lruTime = lastAccess;
          lruFrame = frames[i];
          lruIndex = i;
        }
      }
    }

    return lruIndex;
  }

  getName(): string {
    return "LRU";
  }

  getDescription(): string {
    return "Least Recently Used - Evicts the page that hasn't been used for the longest time";
  }
}
