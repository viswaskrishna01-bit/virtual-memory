import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, SkipForward, RotateCcw, Wand2 } from "lucide-react";
import { Algorithm } from "@/core/types";
import {
  generateRandom,
  generateSequential,
  generateLooping,
  generateLocalityHeavy,
} from "@/utils/presetGenerators";

interface ControlPanelProps {
  algorithm: Algorithm;
  frameCount: number;
  isPlaying: boolean;
  referenceString: string;
  onAlgorithmChange: (algorithm: Algorithm) => void;
  onFrameCountChange: (count: number) => void;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  onReferenceStringChange: (refString: string) => void;
  onGenerate: (preset: string) => void;
}

export function ControlPanel({
  algorithm,
  frameCount,
  isPlaying,
  referenceString,
  onAlgorithmChange,
  onFrameCountChange,
  onPlay,
  onPause,
  onStep,
  onReset,
  onReferenceStringChange,
  onGenerate,
}: ControlPanelProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="reference-string">Reference String</Label>
        <Input
          id="reference-string"
          value={referenceString}
          onChange={(e) => onReferenceStringChange(e.target.value)}
          placeholder="e.g., 0,1,2,3,0,1,4,0,1,2,3,4"
          className="font-mono"
        />
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => onGenerate("random")}
          variant="secondary"
          size="sm"
          className="flex-1"
        >
          <Wand2 className="w-4 h-4 mr-2" />
          Random
        </Button>
        <Button
          onClick={() => onGenerate("sequential")}
          variant="secondary"
          size="sm"
          className="flex-1"
        >
          Sequential
        </Button>
        <Button
          onClick={() => onGenerate("looping")}
          variant="secondary"
          size="sm"
          className="flex-1"
        >
          Looping
        </Button>
        <Button
          onClick={() => onGenerate("locality")}
          variant="secondary"
          size="sm"
          className="flex-1"
        >
          Locality
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="algorithm">Algorithm</Label>
          <Select value={algorithm} onValueChange={(v) => onAlgorithmChange(v as Algorithm)}>
            <SelectTrigger id="algorithm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="FIFO">FIFO</SelectItem>
              <SelectItem value="LRU">LRU</SelectItem>
              <SelectItem value="OPT">Optimal</SelectItem>
              <SelectItem value="AI">AI Adaptive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="frames">Physical Frames: {frameCount}</Label>
          <Slider
            id="frames"
            min={1}
            max={10}
            step={1}
            value={[frameCount]}
            onValueChange={([v]) => onFrameCountChange(v)}
          />
        </div>
      </div>

      <div className="flex gap-2">
        {isPlaying ? (
          <Button onClick={onPause} className="flex-1">
            <Pause className="w-4 h-4 mr-2" />
            Pause
          </Button>
        ) : (
          <Button onClick={onPlay} className="flex-1">
            <Play className="w-4 h-4 mr-2" />
            Play
          </Button>
        )}
        <Button onClick={onStep} variant="secondary" className="flex-1">
          <SkipForward className="w-4 h-4 mr-2" />
          Step
        </Button>
        <Button onClick={onReset} variant="outline" className="flex-1">
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
}
