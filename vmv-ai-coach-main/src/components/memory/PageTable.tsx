import { motion } from "framer-motion";
import { PageTableEntry } from "@/core/types";
import { Check, X } from "lucide-react";

interface PageTableProps {
  pageTable: PageTableEntry[];
  highlightPage?: number;
}

export function PageTable({ pageTable, highlightPage }: PageTableProps) {
  return (
    <div className="overflow-auto max-h-[400px]">
      <table className="w-full">
        <thead className="sticky top-0 bg-card border-b border-border">
          <tr>
            <th className="p-2 text-left text-sm font-semibold">Virtual Page</th>
            <th className="p-2 text-left text-sm font-semibold">Valid</th>
            <th className="p-2 text-left text-sm font-semibold">Frame</th>
          </tr>
        </thead>
        <tbody>
          {pageTable.map((entry) => (
            <motion.tr
              key={entry.virtualPage}
              animate={{
                backgroundColor: entry.virtualPage === highlightPage
                  ? "hsl(var(--primary) / 0.2)"
                  : "transparent",
              }}
              className="border-b border-border/50"
            >
              <td className="p-2 font-mono">{entry.virtualPage}</td>
              <td className="p-2">
                {entry.valid ? (
                  <Check className="w-4 h-4 text-success" />
                ) : (
                  <X className="w-4 h-4 text-error" />
                )}
              </td>
              <td className="p-2 font-mono">
                {entry.frameNumber !== null ? entry.frameNumber : "—"}
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
