import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface ReferenceTimelineProps {
  referenceString: number[];
  currentIndex: number;
  faultIndices: Set<number>;
}

export function ReferenceTimeline({
  referenceString,
  currentIndex,
  faultIndices,
}: ReferenceTimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const currentElement = scrollRef.current.querySelector(`[data-index="${currentIndex}"]`);
      currentElement?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
    }
  }, [currentIndex]);

  return (
    <div ref={scrollRef} className="flex gap-2 overflow-x-auto p-4 pb-6">
      {referenceString.map((page, index) => {
        const isCurrent = index === currentIndex;
        const isPast = index < currentIndex;
        const isFault = faultIndices.has(index);

        return (
          <motion.div
            key={index}
            data-index={index}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: isCurrent ? 1.2 : 1,
              opacity: isPast ? 0.6 : 1,
              backgroundColor: isCurrent
                ? "hsl(var(--primary))"
                : isFault
                ? "hsl(var(--error) / 0.3)"
                : "hsl(var(--muted))",
            }}
            className="relative flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-foreground"
          >
            {page}
            {isCurrent && (
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute -bottom-6 text-xs text-primary font-semibold"
              >
                Current
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
