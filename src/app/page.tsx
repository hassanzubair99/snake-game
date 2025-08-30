"use client";

import { useState } from "react";
import type { FC } from "react";
import { GameSetup } from "@/components/game/GameSetup";
import { GameBoard } from "@/components/game/GameBoard";

export type Difficulty = "easy" | "medium" | "hard";

export const difficultySettings = {
  easy: { pairs: 4, label: "Easy", grid: "grid-cols-4" },
  medium: { pairs: 8, label: "Medium", grid: "grid-cols-4" },
  hard: { pairs: 10, label: "Hard", grid: "grid-cols-5" },
};

const Page: FC = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [gameId, setGameId] = useState<number>(0);
  const [isGameActive, setGameActive] = useState<boolean>(false);

  const startGame = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setGameId((prevId) => prevId + 1);
    setGameActive(true);
  };

  const returnToMenu = () => {
    setGameActive(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold font-headline text-primary">
            Memorable Moments
          </h1>
          <p className="text-muted-foreground mt-2">
            A GenAI-powered memory game.
          </p>
        </header>

        <main className="w-full">
          {isGameActive ? (
            <GameBoard
              key={gameId}
              difficulty={difficulty}
              onGameEnd={returnToMenu}
            />
          ) : (
            <GameSetup onStartGame={startGame} />
          )}
        </main>
      </div>
    </div>
  );
};

export default Page;
