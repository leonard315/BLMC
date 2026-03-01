'use server';
/**
 * @fileOverview An AI assistant flow for BLMC members to answer frequently asked questions.
 *
 * - aiAssistantFAQ - A function that handles the FAQ process.
 * - AiAssistantFAQInput - The input type for the aiAssistantFAQ function.
 * - AiAssistantFAQOutput - The return type for the aiAssistantFAQ function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistantFAQInputSchema = z.object({
  question: z.string().describe('The member\'s frequently asked question about the cooperative.'),
});
export type AiAssistantFAQInput = z.infer<typeof AiAssistantFAQInputSchema>;

const AiAssistantFAQOutputSchema = z.object({
  answer: z.string().describe('The AI assistant\'s answer to the member\'s question.'),
});
export type AiAssistantFAQOutput = z.infer<typeof AiAssistantFAQOutputSchema>;

const aiAssistantFAQPrompt = ai.definePrompt({
  name: 'aiAssistantFAQPrompt',
  input: {schema: AiAssistantFAQInputSchema},
  output: {schema: AiAssistantFAQOutputSchema},
  prompt: `You are an AI assistant for the Bansud Livestock Multipurpose Cooperative (BLMC). Your purpose is to answer frequently asked questions from cooperative members.
Only use the information provided below to answer questions. If the question cannot be answered with the provided information, state that you don't have enough information.
Keep your answers concise and to the point.

Here is some information about BLMC:

-   **Name:** Bansud Livestock Multipurpose Cooperative (BLMC)
-   **Location:** Poblacion, Bansud, Oriental Mindoro
-   **Mission:** To improve communication, financial management, and service delivery between the BLMC Cooperative and its members.
-   **Services:**
    *   Announcements and Events
    *   Membership Management (registration, updates)
    *   Product Borrowing (credit)
    *   Savings Management (deposits, balances)
    *   Individual Ledger/Transaction History
    *   Payment Management
    *   Reports and Analytics
    *   Audit Trail
    *   Security
-   **Membership Registration:** Members can submit membership forms through the system. Administrators will review and respond.
-   **Borrowing Products:** Members can request cooperative products on credit through the system. All borrowed items are recorded and tracked.
-   **Savings:** The system securely holds and updates each member's savings records, allowing members to view their personal ledger and transaction history in real time.
-   **System Features:** BLMC Service Management System is a web-based application designed to provide a convenient digital platform where members can receive announcements, access services, manage their accounts, and monitor their cooperative transactions anytime using their devices. It integrates AI support.
-   **AI Assistant:** The system provides an AI assistant to answer frequently asked questions, guide members through services, and provide instant responses.
-   **Contact:** For specific queries not covered here, please contact BLMC staff directly.

Member's Question: {{{question}}}`,
});

const aiAssistantFAQFlow = ai.defineFlow(
  {
    name: 'aiAssistantFAQFlow',
    inputSchema: AiAssistantFAQInputSchema,
    outputSchema: AiAssistantFAQOutputSchema,
  },
  async (input) => {
    const {output} = await aiAssistantFAQPrompt(input);
    if (!output) {
      throw new Error('AI assistant failed to generate an answer.');
    }
    return output;
  },
);

export async function aiAssistantFAQ(
  input: AiAssistantFAQInput,
): Promise<AiAssistantFAQOutput> {
  return aiAssistantFAQFlow(input);
}
