import OpenAI from 'openai';
import { getCurrentWeather, getLocation, toolsBeta } from './tools.js';
import { renderNewMessage } from './dom.js';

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

const messages = [{ role: 'system', content: 'You are a helpful AI agent. Transform technical data into engaging, conversational responses, but only include the normal information a regular person might want unless they explicitly ask for more. Provide highly specific answers based on the information you are given. Prefer to gather information with the tools provided to you rather than giving basic, generic answers.' }];

async function agent(query) {
  messages.push({ role: 'user', content: query });

  renderNewMessage(query, 'user');

  const runner = client.beta.chat.completions
    .runTools({
      // stream: true,
      model: 'gpt-4-1106-preview',
      messages,
      tools: toolsBeta,
    })
    .on('message', (message) => console.log(message));

  const finalContent = await runner.finalContent();
  // console.log('Final content:', finalContent);
  /**
   * Challenge: enable the agent to remember our conversation history
   * so it can refer to past messages when responding to our questions
   */
  messages.push({ role: 'system', content: finalContent });
  renderNewMessage(finalContent, 'assistant');
}

document.getElementById('form').addEventListener('submit', async function (event) {
  event.preventDefault();
  const inputElement = document.getElementById('user-input');
  inputElement.focus();
  const formData = new FormData(event.target);
  const query = formData.get('user-input');
  event.target.reset();
  await agent(query);
});

// console.log(response.choices[0].message.content);
// console.log();
// await agent();
