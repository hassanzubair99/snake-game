"use client";

import type { FC } from "react";
import { Timer, MousePointerClick } from "lucide-react";

interface GameStatsProps {
  moves: number;
  seconds: number;
}

export const GameStats: FC<GameStatsProps> = ({ moves, seconds }) => {
  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  return (
    <div className="flex gap-4 sm:gap-6 rounded-lg bg-card/50 p-2 px-4 border">
      <div className="flex items-center gap-2 text-lg font-semibold" title="Moves">
        <MousePointerClick className="w-5 h-5 text-primary" />
        <span className="font-mono w-8 text-center">{moves}</span>
        <span className="sr-only">Moves</span>
      </div>
      <div className="flex items-center gap-2 text-lg font-semibold" title="Time">
        <Timer className="w-5 h-5 text-primary" />
        <span className="font-mono w-14 text-center">{formatTime(seconds)}</span>
        <span className="sr-only">Time</span>
      </div>
    </div>
  );
};
