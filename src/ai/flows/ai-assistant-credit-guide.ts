'use server';
/**
 * @fileOverview An AI assistant flow that guides BLMC members through credit and borrowing procedures.
 *
 * - guideCreditBorrowingProcedure - A function that handles guiding members through credit/borrowing procedures.
 * - AiAssistantCreditGuideInput - The input type for the guideCreditBorrowingProcedure function.
 * - AiAssistantCreditGuideOutput - The return type for the guideCreditBorrowingProcedure function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiAssistantCreditGuideInputSchema = z.object({
  query: z
    .string()
    .describe(
      'The member\'s question or request for guidance on credit/borrowing procedures.'
    ),
});
export type AiAssistantCreditGuideInput = z.infer<
  typeof AiAssistantCreditGuideInputSchema
>;

const AiAssistantCreditGuideOutputSchema = z.object({
  guide: z
    .string()
    .describe(
      'A step-by-step guide on credit/borrowing procedures, including requirements and policies.'
    ),
});
export type AiAssistantCreditGuideOutput = z.infer<
  typeof AiAssistantCreditGuideOutputSchema
>;

const aiAssistantCreditGuidePrompt = ai.definePrompt({
  name: 'aiAssistantCreditGuidePrompt',
  input: { schema: AiAssistantCreditGuideInputSchema },
  output: { schema: AiAssistantCreditGuideOutputSchema },
  prompt: `You are the BLMC Service Management System AI assistant. Your role is to provide clear, step-by-step guidance to cooperative members regarding credit and borrowing procedures, including requirements and policies.\n\nBased on the member's request, provide a comprehensive guide. Focus on making the process easy to understand for a cooperative member.\n\nMember's request: {{{query}}}\n\nProvide the guide in a structured, step-by-step format, suitable for a BLMC cooperative member.`,
});

const aiAssistantCreditGuideFlow = ai.defineFlow(
  {
    name: 'aiAssistantCreditGuideFlow',
    inputSchema: AiAssistantCreditGuideInputSchema,
    outputSchema: AiAssistantCreditGuideOutputSchema,
  },
  async (input) => {
    const { output } = await aiAssistantCreditGuidePrompt(input);
    return output!;
  }
);

export async function guideCreditBorrowingProcedure(
  input: AiAssistantCreditGuideInput
): Promise<AiAssistantCreditGuideOutput> {
  return aiAssistantCreditGuideFlow(input);
}
