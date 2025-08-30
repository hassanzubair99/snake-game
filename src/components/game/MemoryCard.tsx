"use client";

import type { FC } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import * as Icons from "lucide-react";

interface MemoryCardProps {
  iconName: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export const MemoryCard: FC<MemoryCardProps> = ({
  iconName,
  isFlipped,
  isMatched,
  onClick,
}) => {
  const LucideIcon = (Icons as any)[iconName] || Icons.BrainCircuit;

  return (
    <div className="aspect-square [perspective:1000px] group" onClick={onClick}>
      <div
        className={cn(
          "relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d]",
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        )}
      >
        {/* Card Back */}
        <div className="absolute w-full h-full [backface-visibility:hidden]">
          <Card className="w-full h-full flex items-center justify-center bg-primary cursor-pointer transition-colors duration-300 group-hover:bg-primary/90">
            <CardContent className="p-0">
              <Icons.BrainCircuit className="w-1/2 h-1/2 text-primary-foreground/30" />
            </CardContent>
          </Card>
        </div>
        {/* Card Front */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <Card
            className={cn(
              "w-full h-full flex items-center justify-center transition-all duration-300 ring-inset",
              isMatched ? "ring-4 ring-accent shadow-lg shadow-accent/50" : "ring-0"
            )}
          >
            <CardContent className="p-0 p-1 sm:p-2 w-full h-full flex items-center justify-center">
                <LucideIcon className="w-3/4 h-3/4 text-primary" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
