"use client";

import type { FC } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";

interface MemoryCardProps {
  imageUrl: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export const MemoryCard: FC<MemoryCardProps> = ({
  imageUrl,
  isFlipped,
  isMatched,
  onClick,
}) => {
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
              <BrainCircuit className="w-1/2 h-1/2 text-primary-foreground/30" />
            </CardContent>
          </Card>
        </div>
        {/* Card Front */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <Card
            className={cn(
              "w-full h-full overflow-hidden transition-all duration-300 ring-inset",
              isMatched ? "ring-4 ring-accent shadow-lg shadow-accent/50" : "ring-0"
            )}
          >
            <CardContent className="p-1 sm:p-2 w-full h-full">
              <div className="relative w-full h-full">
                <Image
                  src={imageUrl}
                  alt="Memory card icon"
                  fill
                  className="object-cover rounded-md"
                  sizes="(max-width: 640px) 20vw, (max-width: 1024px) 15vw, 10vw"
                  data-ai-hint="elegant icon"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
