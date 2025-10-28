import { MemoryFrame, PageTableEntry } from "../types";

export class Optimal {
  selectVictim(
    frames: MemoryFrame[],
    referenceString: number[],
    currentIndex: number
  ): number {
    // Find the page that will be used farthest in the future
    let victimIndex = 0;
    let farthestUse = -1;

    for (let i = 0; i < frames.length; i++) {
      if (frames[i].pageNumber === null) continue;

      const pageNum = frames[i].pageNumber;
      let nextUse = Infinity;

      // Look ahead in reference string
      for (let j = currentIndex + 1; j < referenceString.length; j++) {
        if (referenceString[j] === pageNum) {
          nextUse = j;
          break;
        }
      }

      if (nextUse > farthestUse) {
        farthestUse = nextUse;
        victimIndex = i;
      }
    }

    return victimIndex;
  }

  getName(): string {
    return "OPT";
  }

  getDescription(): string {
    return "Optimal - Evicts the page that won't be used for the longest time (requires future knowledge)";
  }
}
