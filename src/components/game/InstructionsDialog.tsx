"use client";

import { useState, useEffect } from "react";
import type { FC } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface InstructionsDialogProps {
  imageUrl: string;
}

export const InstructionsDialog: FC<InstructionsDialogProps> = ({
  imageUrl,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-primary">
            A Helpful Tip!
          </DialogTitle>
          <DialogDescription>
            The AI has included a guide to help you get started.
          </DialogDescription>
        </DialogHeader>
        <div className="my-4 rounded-lg overflow-hidden border">
          <Image
            src={imageUrl}
            alt="Instructions"
            width={400}
            height={400}
            className="w-full h-auto object-contain"
            data-ai-hint="instruction card"
          />
        </div>
        <DialogFooter>
          <Button onClick={() => setIsOpen(false)} className="w-full">
            Got it, let's play!
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
