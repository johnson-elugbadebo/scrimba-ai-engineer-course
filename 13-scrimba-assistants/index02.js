import { openai } from './config.js';
import moviesData from './movies.txt?raw';

// Get DOM elements
const form = document.querySelector('form');
const input = document.querySelector('input');
const reply = document.querySelector('.reply');

// Store assistant ID after creation
let myAssistant = null;
let currentThread = null;

// Initialize the assistant when the page loads
createAssistant()
  .then((assistant) => {
    myAssistant = assistant;
    console.log('Assistant ready:', assistant);
  })
  .catch((error) => {
    console.error('Failed to create assistant:', error);
  });

// Handle form submission
form.addEventListener('submit', async function (e) {
  e.preventDefault();
  if (!myAssistant) {
    reply.innerHTML = 'Assistant not ready yet. Please try again.';
    return;
  }
  await handleUserInput(input.value);
  input.value = '';
});

async function createAssistant() {
  try {
    // Create and upload the file
    const blob = new Blob([moviesData], { type: 'text/plain' });
    const file = new File([blob], 'movies.txt', { type: 'text/plain' });

    const uploadedFile = await openai.files.create({
      file: file,
      purpose: 'assistants',
    });

    // Create the assistant
    const assistant = await openai.beta.assistants.create({
      instructions: 'You are great at recommending movies. When asked a question, use the information in the provided file to form a friendly response. If you cannot find the answer in the file, respond with "Sorry, I don\'t know." Keep your answers short.',
      name: 'Movie Expert',
      tools: [{ type: 'file_search' }],
      model: 'gpt-4o',
    });

    // Create a vector store for our file
    let vectorStore = await openai.vectorStores.create({
      name: 'Movies Database',
    });

    // Upload files and add them to the Vector Store
    await openai.vectorStores.files.createAndPoll(vectorStore.id, {
      file_id: uploadedFile.id,
    });

    // Update the assistant to use the new Vector Store
    await openai.beta.assistants.update(assistant.id, {
      tool_resources: {
        file_search: {
          vector_store_ids: [vectorStore.id],
        },
      },
    });

    // Create initial thread
    currentThread = await openai.beta.threads.create();

    return assistant;
  } catch (error) {
    console.error('Error creating assistant:', error);
    throw error;
  }
}

async function handleUserInput(userInput) {
  try {
    reply.innerHTML = 'Thinking...';

    // Add the user's message to the thread
    await openai.beta.threads.messages.create(currentThread.id, { role: 'user', content: userInput });

    // Create and run the assistant
    const run = await openai.beta.threads.runs.create(currentThread.id, { assistant_id: myAssistant.id });

    // Poll for the completion
    let runStatus = await openai.beta.threads.runs.retrieve(currentThread.id, run.id);

    while (runStatus.status !== 'completed') {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      runStatus = await openai.beta.threads.runs.retrieve(currentThread.id, run.id);
      console.log('Current status:', runStatus.status);
    }

    // Get the assistant's response
    const messages = await openai.beta.threads.messages.list(currentThread.id);

    // Get the last message and process annotations
    const message = messages.data[0];
    if (message.content[0].type === 'text') {
      const { text } = message.content[0];
      const { annotations } = text;
      const citations = [];

      let processedText = text.value;

      // Process annotations if they exist
      if (annotations && annotations.length > 0) {
        let index = 0;
        for (let annotation of annotations) {
          processedText = processedText.replace(annotation.text, '[' + index + ']');
          const { file_citation } = annotation;
          if (file_citation) {
            const citedFile = await openai.files.retrieve(file_citation.file_id);
            citations.push('[' + index + ']' + citedFile.filename);
          }
          index++;
        }
      }

      // Display processed text without annotations
      reply.innerHTML = processedText;

      // Optionally display citations
      // if (citations.length > 0) {
      //   reply.innerHTML += '\n\nSources:\n' + citations.join('\n');
      // }
    }
  } catch (error) {
    console.error('Error:', error);
    reply.innerHTML = 'Sorry, something went wrong. Please try again.';
  }
}
