import { Agent, run, tool } from "@openai/agents";
import z from "zod";

/*
  Tool: history_fun_fact
  Purpose:
  - Provides a fun fact related to history
  - Can be invoked by agents when a fun historical fact is requested
*/
const historyFunFact = tool({
  name: "history_fun_fact",
  description: "Give a fun fact about a historical event",
  parameters: z.object({}),
  execute: async () => {
    return "Sharks are older than trees.";
  },
});

/*
  Agent: History Tutor
  Responsibilities:
  - Answer historical and general knowledge questions
  - Provide explanations with context
  - Use the history_fun_fact tool when appropriate
*/
const historyTutorAgent = new Agent({
  name: "History Tutor",
  instructions:
    "You provide assistance with historical queries. Explain important events and context clearly.",
  tools: [historyFunFact],
});

/*
  Agent: Math Tutor
  Responsibilities:
  - Solve math-related questions
  - Explain reasoning step by step with examples
*/
const mathTutorAgent = new Agent({
  name: "Math Tutor",
  instructions:
    "You provide help with math problems. Explain your reasoning at each step and include examples",
});

/*
  Agent: Triage Agent
  Responsibilities:
  - Analyze the user's question
  - Decide which specialized agent should handle it
  - Hand off execution to the selected agent
*/
const triageAgent = new Agent({
  name: "Triage Agent",
  instructions:
    "You determine which agent to use based on the user's homework question",
  handoffs: [historyTutorAgent, mathTutorAgent],
});

async function main() {
  /*
    Run:
    - Sends the user query to the triage agent
    - The triage agent routes the request to the appropriate tutor agent
    - The final output is returned and logged
  */
  const result = await run(
    triageAgent,
    "What is the capital of France? Also tell a fun fact."
  );

  console.log(result.finalOutput);
}

main().catch((err) => console.error(err));
/*
Outputs:

  - The capital of France is Paris.
  - Fun fact: Paris is often called "The City of Light" (La Ville Lumière) because it was one of the first cities in the world to have street lighting!
*/
