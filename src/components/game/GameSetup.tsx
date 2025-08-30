"use client";

import { useState } from "react";
import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Difficulty } from "@/app/page";
import { difficultySettings } from "@/app/page";

interface GameSetupProps {
  onStartGame: (difficulty: Difficulty) => void;
}

export const GameSetup: FC<GameSetupProps> = ({ onStartGame }) => {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty>("medium");

  return (
    <div className="animate-in fade-in duration-500">
      <Card className="max-w-md mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-headline">
            Choose Your Challenge
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <RadioGroup
            defaultValue="medium"
            onValueChange={(value: string) =>
              setSelectedDifficulty(value as Difficulty)
            }
            className="grid gap-4 my-6"
          >
            {Object.entries(difficultySettings).map(
              ([key, { label, pairs }]) => (
                <Label
                  key={key}
                  htmlFor={key}
                  className="flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary"
                >
                  <div className="flex flex-col">
                    <span className="font-bold">{label}</span>
                    <span className="text-sm opacity-80">{pairs * 2} Cards</span>
                  </div>
                  <RadioGroupItem value={key} id={key} />
                </Label>
              )
            )}
          </RadioGroup>
          <Button
            onClick={() => onStartGame(selectedDifficulty)}
            className="w-full text-lg"
            size="lg"
          >
            Start Game
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};