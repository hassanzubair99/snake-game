
"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';

const GRID_SIZE = 20;
const TILE_SIZE = 20; // in pixels
const INITIAL_SPEED = 200; // ms

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

type Position = {
  x: number;
  y: number;
};

const getRandomPosition = (): Position => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: -1, y: -1 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [speed, setSpeed] = useState<number | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    setFood(getRandomPosition());
  }, []);

  const startGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(getRandomPosition());
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      e.preventDefault();
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
      }
    },
    [direction]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const gameLoop = useCallback(() => {
    const newSnake = [...snake];
    const head = { ...newSnake[0] };

    switch (direction) {
      case 'UP':
        head.y -= 1;
        break;
      case 'DOWN':
        head.y += 1;
        break;
      case 'LEFT':
        head.x -= 1;
        break;
      case 'RIGHT':
        head.x += 1;
        break;
    }

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setIsGameOver(true);
      setSpeed(null);
      return;
    }
    
    // Self collision
    for (let i = 1; i < newSnake.length; i++) {
      if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
        setIsGameOver(true);
        setSpeed(null);
        return;
      }
    }

    newSnake.unshift(head);

    // Food collision
    if (head.x === food.x && head.y === food.y) {
      setScore((s) => s + 1);
      let newFoodPosition;
      do {
        newFoodPosition = getRandomPosition();
      } while (
        newSnake.some(
          (segment) => segment.x === newFoodPosition.x && segment.y === newFoodPosition.y
        )
      );
      setFood(newFoodPosition);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food]);

  useEffect(() => {
    if (speed !== null && !isGameOver) {
      const interval = setInterval(gameLoop, speed);
      return () => clearInterval(interval);
    }
  }, [gameLoop, speed, isGameOver]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground font-mono">
      <h1 className="text-4xl sm:text-6xl text-primary mb-4">SNAKE GAME</h1>
      
      <div className="relative bg-secondary border-4 border-primary shadow-lg" style={{ width: GRID_SIZE * TILE_SIZE, height: GRID_SIZE * TILE_SIZE }}>
        {snake.map((segment, index) => (
          <div
            key={index}
            className="absolute bg-primary"
            style={{
              width: TILE_SIZE,
              height: TILE_SIZE,
              left: segment.x * TILE_SIZE,
              top: segment.y * TILE_SIZE,
              boxShadow: index === 0 ? '0 0 10px hsl(var(--primary))' : 'none',
              zIndex: 10
            }}
          />
        ))}
        {food.x !== -1 && (
            <div
            className="absolute bg-accent rounded-full"
            style={{
                width: TILE_SIZE,
                height: TILE_SIZE,
                left: food.x * TILE_SIZE,
                top: food.y * TILE_SIZE,
                boxShadow: '0 0 10px hsl(var(--accent))'
            }}
            />
        )}
        {isGameOver && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-20">
            <h2 className="text-4xl text-destructive-foreground font-bold">GAME OVER</h2>
            <p className="text-xl mt-2">Your Score: {score}</p>
            <Button onClick={startGame} className="mt-4" variant="secondary">
              Play Again
            </Button>
          </div>
        )}
      </div>

      <div className="flex justify-between w-full max-w-md mt-4 text-2xl">
        <p>Score: <span className="text-accent font-bold">{score}</span></p>
      </div>

      {!speed && !isGameOver && (
        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-20">
          <Button onClick={startGame} size="lg" variant="default" className="text-2xl">
            Start Game
          </Button>
        </div>
      )}

      <div className="mt-8 text-center text-muted-foreground">
        <p>Use Arrow Keys to Move</p>
      </div>
    </div>
  );
}
