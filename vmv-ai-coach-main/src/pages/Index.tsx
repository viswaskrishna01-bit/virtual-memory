import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { MemorySimulator } from "@/core/MemorySimulator";
import { SimulationState, Algorithm, SimulationMetrics } from "@/core/types";
import { ControlPanel } from "@/components/controls/ControlPanel";
import { MemoryFrame } from "@/components/memory/MemoryFrame";
import { PageTable } from "@/components/memory/PageTable";
import { ReferenceTimeline } from "@/components/memory/ReferenceTimeline";
import { StatsDashboard } from "@/components/stats/StatsDashboard";
import { AICoachBanner } from "@/components/stats/AICoachBanner";
import { analyzePattern } from "@/utils/patternAnalyzer";
import {
  generateRandom,
  generateSequential,
  generateLooping,
  generateLocalityHeavy,
} from "@/utils/presetGenerators";
import { Cpu } from "lucide-react";

const simulator = new MemorySimulator();

const Index = () => {
  const [referenceString, setReferenceString] = useState("0,1,2,3,0,1,4,0,1,2,3,4");
  const [frameCount, setFrameCount] = useState(3);
  const [algorithm, setAlgorithm] = useState<Algorithm>("LRU");
  const [state, setState] = useState<SimulationState | null>(null);
  const [faultIndices, setFaultIndices] = useState<Set<number>>(new Set());
  const [lastEvictedPage, setLastEvictedPage] = useState<number | null>(null);

  const initializeSimulation = useCallback(() => {
    const refArray = referenceString
      .split(",")
      .map((s) => parseInt(s.trim()))
      .filter((n) => !isNaN(n));

    if (refArray.length === 0) return;

    const initialState = simulator.initializeState(refArray, frameCount, algorithm);
    setState(initialState);
    setFaultIndices(new Set());
    setLastEvictedPage(null);
  }, [referenceString, frameCount, algorithm]);

  useEffect(() => {
    initializeSimulation();
  }, [initializeSimulation]);

  const handleStep = () => {
    if (!state || state.currentIndex >= state.referenceString.length) return;

    const { newState, isPageFault, evictedPage } = simulator.step(state);
    setState(newState);
    setLastEvictedPage(evictedPage);

    if (isPageFault) {
      setFaultIndices((prev) => new Set([...prev, state.currentIndex]));
    }
  };

  const handlePlay = () => {
    if (!state) return;
    setState({ ...state, isPlaying: true });
  };

  const handlePause = () => {
    if (!state) return;
    setState({ ...state, isPlaying: false });
  };

  const handleReset = () => {
    initializeSimulation();
  };

  const handleGenerate = (preset: string) => {
    let generated: number[];
    switch (preset) {
      case "random":
        generated = generateRandom();
        break;
      case "sequential":
        generated = generateSequential();
        break;
      case "looping":
        generated = generateLooping();
        break;
      case "locality":
        generated = generateLocalityHeavy();
        break;
      default:
        return;
    }
    setReferenceString(generated.join(","));
  };

  useEffect(() => {
    if (!state?.isPlaying) return;

    const interval = setInterval(() => {
      if (state.currentIndex >= state.referenceString.length) {
        setState({ ...state, isPlaying: false });
        return;
      }
      handleStep();
    }, state.speed);

    return () => clearInterval(interval);
  }, [state?.isPlaying, state?.currentIndex]);

  if (!state) return null;

  const metrics: SimulationMetrics = {
    totalAccesses: state.currentIndex,
    pageFaults: state.pageFaults,
    pageHits: state.pageHits,
    faultRate: state.currentIndex > 0 ? (state.pageFaults / state.currentIndex) * 100 : 0,
    hitRate: state.currentIndex > 0 ? (state.pageHits / state.currentIndex) * 100 : 0,
    efficiency: 100,
  };

  const pattern = analyzePattern(state.referenceString, state.currentIndex - 1);
  const currentPage = state.currentIndex > 0 ? state.referenceString[state.currentIndex - 1] : undefined;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <Cpu className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Virtual Memory Visualizer
            </h1>
          </div>
          <p className="text-muted-foreground">
            See memory management in action—learn, experiment, and optimize with AI-powered insights
          </p>
        </div>

        {/* Stats Dashboard */}
        <StatsDashboard metrics={metrics} patternType={pattern.type} />

        {/* AI Coach */}
        {state.currentIndex >= 8 && <AICoachBanner analysis={pattern} currentAlgorithm={algorithm} />}

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Controls */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Controls</h2>
            <ControlPanel
              algorithm={algorithm}
              frameCount={frameCount}
              isPlaying={state.isPlaying}
              referenceString={referenceString}
              onAlgorithmChange={setAlgorithm}
              onFrameCountChange={setFrameCount}
              onPlay={handlePlay}
              onPause={handlePause}
              onStep={handleStep}
              onReset={handleReset}
              onReferenceStringChange={setReferenceString}
              onGenerate={handleGenerate}
            />
          </Card>

          {/* Middle Column - Memory Visualization */}
          <Card className="lg:col-span-2 p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Physical Memory</h2>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                {state.frames.map((frame) => (
                  <MemoryFrame
                    key={frame.frameNumber}
                    frame={frame}
                    isNew={frame.pageNumber === currentPage && state.currentIndex > 0}
                    isEvicted={frame.pageNumber === lastEvictedPage}
                  />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Page Table</h2>
              <PageTable pageTable={state.pageTable} highlightPage={currentPage} />
            </div>
          </Card>
        </div>

        {/* Timeline */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Reference String Timeline</h2>
          <ReferenceTimeline
            referenceString={state.referenceString}
            currentIndex={state.currentIndex}
            faultIndices={faultIndices}
          />
        </Card>
      </div>
    </div>
  );
};

export default Index;
