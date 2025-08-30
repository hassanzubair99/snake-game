'use server';
/**
 * @fileOverview This file defines a Genkit flow to generate card sets for a memory game.
 *
 * The flow can optionally include an instruction card to help new players learn the game.
 *
 * @module src/ai/flows/generate-cards-with-instructions
 *
 * @exports generateCardsWithInstructions - A function that generates the card set.
 * @exports GenerateCardsWithInstructionsInput - The input type for the generateCardsWithInstructions function.
 * @exports GenerateCardsWithInstructionsOutput - The return type for the generateCardsWithInstructions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const GenerateCardsWithInstructionsInputSchema = z.object({
  numPairs: z.number().describe('The number of card pairs to generate.'),
});
export type GenerateCardsWithInstructionsInput = z.infer<
  typeof GenerateCardsWithInstructionsInputSchema
>;

// Define the output schema
const GenerateCardsWithInstructionsOutputSchema = z.object({
  cards: z
    .array(z.string())
    .describe('An array of base64 encoded data URIs for the card images.'),
  hasInstructions: z
    .boolean()
    .describe('Whether the card set includes an instruction card.'),
});
export type GenerateCardsWithInstructionsOutput = z.infer<
  typeof GenerateCardsWithInstructionsOutputSchema
>;

// Exported function to generate cards
export async function generateCardsWithInstructions(
  input: GenerateCardsWithInstructionsInput
): Promise<GenerateCardsWithInstructionsOutput> {
  return generateCardsWithInstructionsFlow(input);
}

const generateCardImages = async (count: number): Promise<string[]> => {
  const imageGenerationPromises = Array.from({length: count}, async (_, i) => {
    const response = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a unique, simple, elegant icon for a memory game card, ${i}`,
    });
    const {media} = response;
    return media.url;
  });

  return Promise.all(imageGenerationPromises);
};

const generateInstructionsCard = async (): Promise<string> => {
  const response = await ai.generate({
    model: 'googleai/imagen-4.0-fast-generate-001',
    prompt: `Generate an instruction card for a memory game.  The card should have the title 'How to Play' and the following text: Flip over any two cards. If the images match, keep the cards flipped over. Otherwise, flip the cards back over. The goal is to match all cards in pairs.  Good luck!`,
  });
  const {media} = response;
  return media.url;
};

// Define the prompt (not used in this implementation but kept for future use)
const cardSetPrompt = ai.definePrompt({
  name: 'cardSetPrompt',
  input: {schema: GenerateCardsWithInstructionsInputSchema},
  output: {schema: GenerateCardsWithInstructionsOutputSchema},
  prompt: `Generate a set of memory game cards with {{{numPairs}}} pairs.`, // Placeholder prompt
});

// Define the flow
const generateCardsWithInstructionsFlow = ai.defineFlow(
  {
    name: 'generateCardsWithInstructionsFlow',
    inputSchema: GenerateCardsWithInstructionsInputSchema,
    outputSchema: GenerateCardsWithInstructionsOutputSchema,
  },
  async input => {
    const numUniqueCards = input.numPairs;
    const cardImages = await generateCardImages(numUniqueCards);
    const cards = [...cardImages, ...cardImages];

    let hasInstructions = false;
    if (Math.random() < 0.3) {
      const instructionCard = await generateInstructionsCard();
      cards.push(instructionCard);
      hasInstructions = true;
    }

    // Shuffle the cards (Fisher-Yates shuffle)
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    return {cards, hasInstructions};
  }
);
