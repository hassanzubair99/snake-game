"use client";

import type { FC } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface GameCompleteDialogProps {
  open: boolean;
  moves: number;
  seconds: number;
  onPlayAgain: () => void;
  onReturnToMenu: () => void;
}

export const GameCompleteDialog: FC<GameCompleteDialogProps> = ({
  open,
  moves,
  seconds,
  onPlayAgain,
  onReturnToMenu,
}) => {
  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    if (minutes > 0) {
      return `${minutes} minute${minutes > 1 ? "s" : ""} and ${secs} second${
        secs !== 1 ? "s" : ""
      }`;
    }
    return `${secs} second${secs !== 1 ? "s" : ""}`;
  };

  return (
    <AlertDialog open={open}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center text-3xl font-headline text-primary">
            Congratulations!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-base sm:text-lg pt-4">
            You matched all the cards!
            <div className="font-semibold text-foreground mt-4 space-y-1">
              <p>Time: {formatTime(seconds)}</p>
              <p>Moves: {moves}</p>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row sm:justify-center gap-2 mt-4">
          <Button
            onClick={onReturnToMenu}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Back to Menu
          </Button>
          <Button
            onClick={onPlayAgain}
            className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Play Again
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
