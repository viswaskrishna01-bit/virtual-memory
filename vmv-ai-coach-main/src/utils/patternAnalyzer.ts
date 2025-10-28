import { PatternAnalysis, Algorithm } from "@/core/types";

export function analyzePattern(
  referenceString: number[],
  currentIndex: number
): PatternAnalysis {
  if (currentIndex < 8) {
    return {
      type: "random",
      confidence: 0,
      recommendation: "LRU",
      reasoning: "Collecting data... Need 8+ accesses to analyze patterns.",
    };
  }

  const recentAccesses = referenceString.slice(0, currentIndex + 1);
  
  // Analyze temporal locality (recent reuse)
  const temporalScore = analyzeTemporalLocality(recentAccesses);
  
  // Analyze spatial locality (sequential access)
  const spatialScore = analyzeSpatialLocality(recentAccesses);
  
  // Analyze cyclic patterns
  const cyclicScore = analyzeCyclicPattern(recentAccesses);
  
  // Determine dominant pattern
  const maxScore = Math.max(temporalScore, spatialScore, cyclicScore);
  
  if (maxScore < 0.3) {
    return {
      type: "random",
      confidence: 1 - maxScore,
      recommendation: "LRU",
      reasoning: "Random access pattern detected. LRU provides good general-purpose performance.",
    };
  }
  
  if (temporalScore === maxScore) {
    return {
      type: "temporal",
      confidence: temporalScore,
      recommendation: "LRU",
      reasoning: `Strong temporal locality detected (${(temporalScore * 100).toFixed(0)}% confidence). Pages are being reused within a short window—LRU excels here by keeping recently accessed pages in memory.`,
    };
  }
  
  if (spatialScore === maxScore) {
    return {
      type: "spatial",
      confidence: spatialScore,
      recommendation: "FIFO",
      reasoning: `Sequential access pattern detected (${(spatialScore * 100).toFixed(0)}% confidence). FIFO works well for streaming access patterns where pages are accessed once in order.`,
    };
  }
  
  return {
    type: "cyclic",
    confidence: cyclicScore,
    recommendation: "OPT",
    reasoning: `Repeating cyclic pattern detected (${(cyclicScore * 100).toFixed(0)}% confidence). Optimal algorithm can exploit this predictable behavior for maximum efficiency.`,
  };
}

function analyzeTemporalLocality(accesses: number[]): number {
  const windowSize = 5;
  let reuseCount = 0;
  let totalChecks = 0;

  for (let i = windowSize; i < accesses.length; i++) {
    const currentPage = accesses[i];
    const recentWindow = accesses.slice(i - windowSize, i);
    
    if (recentWindow.includes(currentPage)) {
      reuseCount++;
    }
    totalChecks++;
  }

  return totalChecks > 0 ? reuseCount / totalChecks : 0;
}

function analyzeSpatialLocality(accesses: number[]): number {
  let sequentialCount = 0;
  let totalTransitions = accesses.length - 1;

  for (let i = 1; i < accesses.length; i++) {
    if (Math.abs(accesses[i] - accesses[i - 1]) === 1) {
      sequentialCount++;
    }
  }

  return totalTransitions > 0 ? sequentialCount / totalTransitions : 0;
}

function analyzeCyclicPattern(accesses: number[]): number {
  // Look for repeating sequences
  const minCycleLength = 3;
  const maxCycleLength = Math.min(10, Math.floor(accesses.length / 3));
  
  let bestScore = 0;

  for (let cycleLen = minCycleLength; cycleLen <= maxCycleLength; cycleLen++) {
    let matches = 0;
    let comparisons = 0;

    for (let i = cycleLen; i < accesses.length; i++) {
      if (accesses[i] === accesses[i - cycleLen]) {
        matches++;
      }
      comparisons++;
    }

    const score = comparisons > 0 ? matches / comparisons : 0;
    bestScore = Math.max(bestScore, score);
  }

  return bestScore;
}
