'use server';
/**
 * @fileOverview This file implements a Genkit flow for the AI assistant to help BLMC members
 * check their personal financial information including savings, debt, credit balances, and
 * transaction history from their ledger.
 *
 * - aiAssistantFinancialCheck - A function that handles the AI assistant's financial query process.
 * - AIAssistantFinancialCheckInput - The input type for the aiAssistantFinancialCheck function.
 * - AIAssistantFinancialCheckOutput - The return type for the aiAssistantFinancialCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIAssistantFinancialCheckInputSchema = z.object({
  memberId: z.string().describe('The unique identifier of the BLMC member.'),
  query: z.string().describe('The member\'s question or request regarding their financial standing (savings, debt, credit, ledger history).'),
});
export type AIAssistantFinancialCheckInput = z.infer<typeof AIAssistantFinancialCheckInputSchema>;

const AIAssistantFinancialCheckOutputSchema = z.object({
  financialSummary: z.string().describe('A comprehensive, natural language summary of the member\'s requested financial information.'),
});
export type AIAssistantFinancialCheckOutput = z.infer<typeof AIAssistantFinancialCheckOutputSchema>;

// Mock data for demonstration purposes. In a real application, this would fetch data from a database or a service.
const mockFinancialData = {
  'member123': {
    savingsBalance: 5500.75,
    outstandingDebt: 1200.50,
    availableCredit: 800.00,
  },
  'member456': {
    savingsBalance: 12345.67,
    outstandingDebt: 0.00,
    availableCredit: 2000.00,
  },
};

const mockTransactionHistory = {
  'member123': [
    { date: '2023-10-26', type: 'Deposit', description: 'Savings Deposit', amount: 1000.00, balanceAfter: 5500.75 },
    { date: '2023-10-15', type: 'Loan Payment', description: 'Product Loan Repayment', amount: -200.00, balanceAfter: 4500.75 },
    { date: '2023-09-01', type: 'Credit', description: 'Borrowed Product (Rice)', amount: -500.00, balanceAfter: 4700.75 },
    { date: '2023-08-05', type: 'Deposit', description: 'Savings Deposit', amount: 500.00, balanceAfter: 5200.75 },
  ],
  'member456': [
    { date: '2023-11-01', type: 'Deposit', description: 'Savings Deposit', amount: 2000.00, balanceAfter: 12345.67 },
    { date: '2023-10-20', type: 'Deposit', description: 'Dividend Payout', amount: 1500.00, balanceAfter: 10345.67 },
  ],
};

const getMemberFinancialSummary = ai.defineTool(
  {
    name: 'getMemberFinancialSummary',
    description: 'Retrieves the current savings balance, outstanding debt, and available credit for a specific BLMC member.',
    inputSchema: z.object({
      memberId: z.string().describe('The unique identifier of the BLMC member.'),
    }),
    outputSchema: z.object({
      savingsBalance: z.number().describe('The current total savings balance of the member.'),
      outstandingDebt: z.number().describe('The total outstanding debt the member has.'),
      availableCredit: z.number().describe('The total available credit for product borrowing.'),
    }),
  },
  async (input) => {
    const data = mockFinancialData[input.memberId as keyof typeof mockFinancialData];
    if (!data) {
      throw new Error(`Financial summary not found for member ID: ${input.memberId}`);
    }
    return data;
  }
);

const getMemberTransactionHistory = ai.defineTool(
  {
    name: 'getMemberTransactionHistory',
    description: 'Retrieves a list of recent financial transactions (deposits, loan payments, credit, etc.) for a specific BLMC member, acting as their ledger.',
    inputSchema: z.object({
      memberId: z.string().describe('The unique identifier of the BLMC member.'),
      limit: z.number().optional().describe('Optional: The maximum number of recent transactions to retrieve. Defaults to 5.'),
    }),
    outputSchema: z.array(z.object({
      date: z.string().describe('The date of the transaction in YYYY-MM-DD format.'),
      type: z.string().describe('The type of transaction (e.g., Deposit, Loan Payment, Credit).'),
      description: z.string().describe('A brief description of the transaction.'),
      amount: z.number().describe('The amount of the transaction. Negative for debits, positive for credits.'),
      balanceAfter: z.number().describe('The balance after this transaction.'),
    })),
  },
  async (input) => {
    const history = mockTransactionHistory[input.memberId as keyof typeof mockTransactionHistory];
    if (!history) {
      return []; // Return empty array if no history found
    }
    return history.slice(0, input.limit || 5);
  }
);

const aiAssistantFinancialCheckPrompt = ai.definePrompt({
  name: 'aiAssistantFinancialCheckPrompt',
  input: {schema: AIAssistantFinancialCheckInputSchema},
  output: {schema: AIAssistantFinancialCheckOutputSchema},
  tools: [getMemberFinancialSummary, getMemberTransactionHistory],
  prompt: `You are the friendly and helpful BLMC Service Management System AI Assistant.
Your main goal is to assist members in understanding their financial standing within the cooperative.

The user is asking a question about their financial records. Based on their query, use the available tools to fetch the necessary information (savings, debt, credit balances, or transaction history from their ledger).

If the user asks for balances (savings, debt, credit), use the 'getMemberFinancialSummary' tool.
If the user asks for transaction history or ledger details, use the 'getMemberTransactionHistory' tool.
If the user asks for both, use both tools.
Always provide a clear and concise summary of the information you retrieve in a friendly, conversational tone.

If no information is found for the given member ID after using the tools, politely inform the user that you could not retrieve their financial details and suggest they double-check their member ID or contact support.
If you don't understand the query or cannot fulfill the request even after using the tools, offer further assistance.

Member ID: {{{memberId}}}
Query: {{{query}}}

Provide the financial summary here:`,
});

const aiAssistantFinancialCheckFlow = ai.defineFlow(
  {
    name: 'aiAssistantFinancialCheckFlow',
    inputSchema: AIAssistantFinancialCheckInputSchema,
    outputSchema: AIAssistantFinancialCheckOutputSchema,
  },
  async (input) => {
    const {output} = await aiAssistantFinancialCheckPrompt(input);
    return output!;
  }
);

export async function aiAssistantFinancialCheck(input: AIAssistantFinancialCheckInput): Promise<AIAssistantFinancialCheckOutput> {
  return aiAssistantFinancialCheckFlow(input);
}
