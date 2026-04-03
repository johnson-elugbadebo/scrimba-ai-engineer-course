import OpenAI from 'openai';
import { getCurrentWeather, getLocation, tools } from './tools.js';

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // This is the default and can be omitted
  dangerouslyAllowBrowser: true,
});

const availableFunctions = {
  getCurrentWeather: getCurrentWeather,
  getLocation: getLocation,
};

/**
 * Goal - build an agent that can get the current weather at my current location
 * and give me some localized ideas of activities I can do.
 */

async function agent(query) {
  const messages = [
    { role: 'system', content: "You are a helpful AI agent. Give highly specific answers based on the information you're provided. Prefer to gather information with the tools provided to you rather than giving basic, generic answers." },
    { role: 'user', content: query },
  ];

  const MAX_ITERATIONS = 5;

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    console.log(`Iteration #${i + 1}`);
    const response = await client.chat.completions.create({
      model: 'gpt-3.5-turbo-1106',
      messages: messages,
      tools: tools,
      store: true,
    });

    console.log(response.choices[0]);

    //Check finish_reason
    // if stop, return result
    // else if "tool_calls", call functions, append results, continue loop

    const { finish_reason: finishReason, message } = response.choices[0];
    const { tool_calls: toolCalls } = message;
    console.log(toolCalls);
    messages.push(message);

    if (finishReason === 'stop') {
      console.log(message.content);
      console.log('AGENT ENDING');
      return;
    } else if (finishReason === 'tool_calls') {
      for (const toolCall of toolCalls) {
        // get the function name
        // access the actual function from object of available functions
        // call that function
        // console.log result

        const functionName = toolCall.function.name;
        const functionToCall = availableFunctions[functionName];
        const functionArgs = JSON.parse(toolCall.function.arguments);
        const functionResponse = await functionToCall(functionArgs);
        // console.log(functionResponse);
        messages.push({
          role: 'tool',
          tool_call_id: toolCall.id,
          name: functionName,
          content: functionResponse.toString(),
        });
      }
    }
  }
}

// console.log(response.choices[0].message.content);
// console.log();
await agent('What is the weather in my current location?');
