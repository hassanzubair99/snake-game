"use client";

import { useState, useEffect, useCallback } from "react";
import type { FC } from "react";
import { Loader2, RefreshCw, Menu } from "lucide-react";
import { generateCardsWithInstructions } from "@/ai/flows/generate-cards-with-instructions";
import type { Difficulty } from "@/app/page";
import { difficultySettings } from "@/app/page";
import { MemoryCard } from "@/components/game/MemoryCard";
import { GameStats } from "@/components/game/GameStats";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { GameCompleteDialog } from "@/components/game/GameCompleteDialog";
import { InstructionsDialog } from "@/components/game/InstructionsDialog";

interface GameBoardProps {
  difficulty: Difficulty;
  onGameEnd: () => void;
}

type CardState = {
  id: number;
  imageUrl: string;
};

export const GameBoard: FC<GameBoardProps> = ({ difficulty, onGameEnd }) => {
  const { toast } = useToast();
  const [cards, setCards] = useState<CardState[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [instructionCardUrl, setInstructionCardUrl] = useState<string | null>(
    null
  );

  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedImageUrls, setMatchedImageUrls] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isGameWon, setIsGameWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const numPairs = difficultySettings[difficulty].pairs;

  const initializeGame = useCallback(async () => {
    setIsLoading(true);
    setFlippedIndices([]);
    setMatchedImageUrls([]);
    setMoves(0);
    setSeconds(0);
    setIsGameWon(false);
    setInstructionCardUrl(null);

    try {
      const { cards: returnedUrls, hasInstructions } =
        await generateCardsWithInstructions({ numPairs });
      let gameImageUrls = [...returnedUrls];

      if (hasInstructions) {
        const urlCounts = returnedUrls.reduce<Record<string, number>>(
          (acc, url) => {
            acc[url] = (acc[url] || 0) + 1;
            return acc;
          },
          {}
        );

        const instructionUrl = Object.keys(urlCounts).find(
          (url) => urlCounts[url] === 1
        );

        if (instructionUrl) {
          setInstructionCardUrl(instructionUrl);
          gameImageUrls = returnedUrls.filter((url) => url !== instructionUrl);
        }
      }

      gameImageUrls.sort(() => Math.random() - 0.5);
      setCards(
        gameImageUrls.map((imageUrl, index) => ({ id: index, imageUrl }))
      );
    } catch (error) {
      console.error("Failed to generate cards:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate game cards. Please try again.",
      });
      onGameEnd();
    } finally {
      setIsLoading(false);
    }
  }, [numPairs, onGameEnd, toast]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    if (isLoading || isGameWon) return;
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isLoading, isGameWon]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      setIsChecking(true);
      setMoves((m) => m + 1);
      const [firstIndex, secondIndex] = flippedIndices;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (firstCard.imageUrl === secondCard.imageUrl) {
        setMatchedImageUrls((prev) => [...prev, firstCard.imageUrl]);
        setFlippedIndices([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
          setIsChecking(false);
        }, 1200);
      }
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (cards.length > 0 && matchedImageUrls.length === numPairs) {
      setIsGameWon(true);
    }
  }, [matchedImageUrls, numPairs, cards.length]);

  const handleCardClick = (index: number) => {
    if (
      isChecking ||
      flippedIndices.length >= 2 ||
      flippedIndices.includes(index) ||
      isCardMatched(cards[index].imageUrl)
    ) {
      return;
    }
    setFlippedIndices((prev) => [...prev, index]);
  };

  const isCardFlipped = (index: number) => flippedIndices.includes(index);
  const isCardMatched = (imageUrl: string) =>
    matchedImageUrls.includes(imageUrl);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-96">
        <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
        <p className="text-xl">Generating your unique game...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
      <div className="w-full flex justify-between items-center px-2">
        <GameStats moves={moves} seconds={seconds} />
        <div className="flex gap-2">
          <Button
            onClick={() => initializeGame()}
            variant="outline"
            className="border-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset
          </Button>
          <Button onClick={onGameEnd} variant="secondary">
            <Menu className="mr-2 h-4 w-4" />
            Menu
          </Button>
        </div>
      </div>
      <div
        className={`grid ${difficultySettings[difficulty].grid} gap-2 sm:gap-4`}
      >
        {cards.map((card, index) => (
          <MemoryCard
            key={card.id}
            imageUrl={card.imageUrl}
            isFlipped={isCardFlipped(index) || isCardMatched(card.imageUrl)}
            isMatched={isCardMatched(card.imageUrl)}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>
      {instructionCardUrl && <InstructionsDialog imageUrl={instructionCardUrl} />}
      <GameCompleteDialog
        open={isGameWon}
        moves={moves}
        seconds={seconds}
        onPlayAgain={initializeGame}
        onReturnToMenu={onGameEnd}
      />
    </div>
  );
};
