import { motion } from "framer-motion";
import { PatternAnalysis } from "@/core/types";
import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

interface AICoachBannerProps {
  analysis: PatternAnalysis;
  currentAlgorithm: string;
}

export function AICoachBanner({ analysis, currentAlgorithm }: AICoachBannerProps) {
  const isRecommended = currentAlgorithm === analysis.recommendation;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className={`p-4 border-2 ${
          isRecommended
            ? "border-success bg-success/10"
            : "border-warning bg-warning/10"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`p-2 rounded-lg ${
              isRecommended ? "bg-success/20" : "bg-warning/20"
            }`}
          >
            <Sparkles
              className={`w-5 h-5 ${
                isRecommended ? "text-success" : "text-warning"
              }`}
            />
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm">AI Coach Recommendation</h3>
              {isRecommended && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-success text-success-foreground">
                  ✓ Optimal
                </span>
              )}
            </div>
            <p className="text-sm text-foreground/80">{analysis.reasoning}</p>
            {!isRecommended && (
              <p className="text-sm font-medium text-warning">
                💡 Try switching to {analysis.recommendation} for better performance!
              </p>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
