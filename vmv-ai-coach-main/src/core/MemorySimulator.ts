import { SimulationState, PageTableEntry, MemoryFrame, Algorithm } from "./types";
import { FIFO } from "./algorithms/FIFO";
import { LRU } from "./algorithms/LRU";
import { Optimal } from "./algorithms/Optimal";

export class MemorySimulator {
  private fifo = new FIFO();
  private lru = new LRU();
  private optimal = new Optimal();

  initializeState(
    referenceString: number[],
    frameCount: number,
    algorithm: Algorithm
  ): SimulationState {
    const maxPage = Math.max(...referenceString);
    const pageTable: PageTableEntry[] = [];

    for (let i = 0; i <= maxPage; i++) {
      pageTable.push({
        virtualPage: i,
        valid: false,
        frameNumber: null,
      });
    }

    const frames: MemoryFrame[] = [];
    for (let i = 0; i < frameCount; i++) {
      frames.push({
        frameNumber: i,
        pageNumber: null,
        loadTime: 0,
      });
    }

    return {
      referenceString,
      currentIndex: 0,
      frames,
      pageTable,
      pageFaults: 0,
      pageHits: 0,
      algorithm,
      isPlaying: false,
      speed: 1000,
    };
  }

  step(state: SimulationState): {
    newState: SimulationState;
    isPageFault: boolean;
    evictedPage: number | null;
  } {
    if (state.currentIndex >= state.referenceString.length) {
      return { newState: state, isPageFault: false, evictedPage: null };
    }

    const pageNumber = state.referenceString[state.currentIndex];
    const pageEntry = state.pageTable[pageNumber];
    let isPageFault = false;
    let evictedPage: number | null = null;

    const newState = { ...state };
    newState.pageTable = [...state.pageTable];
    newState.frames = [...state.frames];

    // Check if page is already in memory
    if (pageEntry.valid) {
      // Page hit
      newState.pageHits++;
      newState.pageTable[pageNumber] = {
        ...pageEntry,
        lastAccessed: state.currentIndex,
      };
    } else {
      // Page fault
      isPageFault = true;
      newState.pageFaults++;

      // Find empty frame or select victim
      let targetFrameIndex = newState.frames.findIndex((f) => f.pageNumber === null);

      if (targetFrameIndex === -1) {
        // Need to evict a page
        targetFrameIndex = this.selectVictim(newState, state.currentIndex);
        const victimPage = newState.frames[targetFrameIndex].pageNumber;
        
        if (victimPage !== null) {
          evictedPage = victimPage;
          newState.pageTable[victimPage] = {
            ...newState.pageTable[victimPage],
            valid: false,
            frameNumber: null,
          };
        }
      }

      // Load page into frame
      newState.frames[targetFrameIndex] = {
        frameNumber: targetFrameIndex,
        pageNumber,
        loadTime: state.currentIndex,
      };

      newState.pageTable[pageNumber] = {
        virtualPage: pageNumber,
        valid: true,
        frameNumber: targetFrameIndex,
        lastAccessed: state.currentIndex,
        loadTime: state.currentIndex,
      };
    }

    newState.currentIndex++;
    return { newState, isPageFault, evictedPage };
  }

  private selectVictim(state: SimulationState, currentIndex: number): number {
    switch (state.algorithm) {
      case "FIFO":
        return this.fifo.selectVictim(state.frames);
      case "LRU":
        return this.lru.selectVictim(state.frames, state.pageTable);
      case "OPT":
      case "AI":
        return this.optimal.selectVictim(state.frames, state.referenceString, currentIndex);
      default:
        return 0;
    }
  }

  reset(state: SimulationState): SimulationState {
    return this.initializeState(
      state.referenceString,
      state.frames.length,
      state.algorithm
    );
  }
}
