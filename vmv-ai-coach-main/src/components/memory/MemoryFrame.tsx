import { motion } from "framer-motion";
import { MemoryFrame as MemoryFrameType } from "@/core/types";

interface MemoryFrameProps {
  frame: MemoryFrameType;
  isNew?: boolean;
  isEvicted?: boolean;
}

export function MemoryFrame({ frame, isNew, isEvicted }: MemoryFrameProps) {
  return (
    <motion.div
      initial={isNew ? { scale: 0.8, opacity: 0 } : false}
      animate={{ 
        scale: 1, 
        opacity: 1,
        backgroundColor: isEvicted 
          ? "hsl(var(--error) / 0.2)" 
          : frame.pageNumber !== null 
          ? "hsl(var(--primary) / 0.2)" 
          : "hsl(var(--muted) / 0.5)"
      }}
      transition={{ duration: 0.3 }}
      className="relative h-24 rounded-lg border-2 border-border flex flex-col items-center justify-center gap-2"
    >
      <div className="text-xs text-muted-foreground">Frame {frame.frameNumber}</div>
      {frame.pageNumber !== null ? (
        <motion.div
          initial={isNew ? { y: -20 } : false}
          animate={{ y: 0 }}
          className="text-2xl font-bold text-primary"
        >
          Page {frame.pageNumber}
        </motion.div>
      ) : (
        <div className="text-xl text-muted-foreground">—</div>
      )}
      {isNew && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-success flex items-center justify-center"
        >
          <span className="text-xs text-success-foreground">✓</span>
        </motion.div>
      )}
    </motion.div>
  );
}
