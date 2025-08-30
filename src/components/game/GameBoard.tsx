"use client";

import { useState, useEffect, useCallback } from "react";
import type { FC } from "react";
import { Loader2, RefreshCw, Menu } from "lucide-react";
import type { Difficulty } from "@/app/page";
import { difficultySettings } from "@/app/page";
import { MemoryCard } from "@/components/game/MemoryCard";
import { GameStats } from "@/components/game/GameStats";
import { Button } from "@/components/ui/button";
import { GameCompleteDialog } from "@/components/game/GameCompleteDialog";

interface GameBoardProps {
  difficulty: Difficulty;
  onGameEnd: () => void;
}

type CardState = {
  id: number;
  iconName: string;
};

const iconList = ['Heart', 'Star', 'Cloud', 'Sun', 'Moon', 'Atom', 'Anchor', 'Feather', 'Cherry', 'Shell', 'Puzzle'];

const createShuffledCards = (numPairs: number): CardState[] => {
  const uniqueIcons = iconList.slice(0, numPairs);
  const gameIcons = [...uniqueIcons, ...uniqueIcons];
  
  // Fisher-Yates shuffle algorithm
  for (let i = gameIcons.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [gameIcons[i], gameIcons[j]] = [gameIcons[j], gameIcons[i]];
  }
  
  return gameIcons.map((iconName, index) => ({ id: index, iconName }));
};


export const GameBoard: FC<GameBoardProps> = ({ difficulty, onGameEnd }) => {
  const numPairs = difficultySettings[difficulty].pairs;

  const [cards, setCards] = useState<CardState[]>(() => createShuffledCards(numPairs));
  const [isLoading, setIsLoading] = useState(false);

  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedIcons, setMatchedIcons] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isGameWon, setIsGameWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const initializeGame = useCallback(() => {
    setIsLoading(true);
    setFlippedIndices([]);
    setMatchedIcons([]);
    setMoves(0);
    setSeconds(0);
    setIsGameWon(false);
    
    setCards(createShuffledCards(numPairs));
    
    setTimeout(() => {
      setIsLoading(false);
    }, 500);

  }, [numPairs]);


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

      if (firstCard.iconName === secondCard.iconName) {
        setMatchedIcons((prev) => [...prev, firstCard.iconName]);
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
    if (cards.length > 0 && matchedIcons.length === numPairs) {
      setIsGameWon(true);
    }
  }, [matchedIcons, numPairs, cards.length]);

  const handleCardClick = (index: number) => {
    if (
      isChecking ||
      flippedIndices.length >= 2 ||
      flippedIndices.includes(index) ||
      isCardMatched(cards[index].iconName)
    ) {
      return;
    }
    setFlippedIndices((prev) => [...prev, index]);
  };

  const isCardFlipped = (index: number) => flippedIndices.includes(index);
  const isCardMatched = (iconName: string) =>
    matchedIcons.includes(iconName);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-96">
        <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
        <p className="text-xl">Setting up your game...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
      <div className="w-full flex justify-between items-center px-2">
        <GameStats moves={moves} seconds={seconds} />
        <div className="flex gap-2">
          <Button
            onClick={initializeGame}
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
            iconName={card.iconName}
            isFlipped={isCardFlipped(index) || isCardMatched(card.iconName)}
            isMatched={isCardMatched(card.iconName)}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>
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
