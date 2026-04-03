import { openai } from './config.js';
// Import the text file directly - Vite will handle this
import moviesData from './movies.txt?raw';

// First, create a Blob from the text content
const blob = new Blob([moviesData], { type: 'text/plain' });
const file = new File([blob], 'movies.txt', { type: 'text/plain' });

// Upload the file first
const uploadedFile = await openai.files.create({
  file: await fetch('movies.txt'),
  purpose: 'assistants',
});

console.log('File uploaded:', uploadedFile);

// Create Movie Expert Assistant

async function createAssistant() {
  // 1. Create the assistant without files first
  const myAssistant = await openai.beta.assistants.create({
    name: 'Movie Expert',
    description: 'Movie Expert who recommends movies',
    instructions: 'You are great at recommending movies. When asked a question, use the information in the provided file to form a friendly response. If you cannot find the answer in the file, do your best to infer what the answer should be.',
    model: 'gpt-4o',
    tools: [{ type: 'file_search' }],
    // file_ids: [uploadedFile.id],
  });
  console.log('Assistant created:', myAssistant);

  // Create a vector store for our file.
  let vectorStore = await openai.vectorStores.create({
    name: 'Movies Database',
  });

  // 2. Upload files and add them to a Vector Store
  await openai.vectorStores.files.createAndPoll(vectorStore.id, { file_id: uploadedFile.id });

  // 3: Update the assistant to use the new Vector Store
  await openai.beta.assistants.update(myAssistant.id, {
    tool_resources: { file_search: { vector_store_ids: [vectorStore.id] } },
  });

  // 4. Create a Thread
  const thread = await openai.beta.threads.create({
    messages: [{ role: 'user', content: 'Can you recommend a comedy?' }],
  });

  // The thread now has a vector store in its tool resources.
  // console.log(thread.tool_resources?.file_search);

  // 4. Create a Run
  const run = await openai.beta.threads.runs.createAndPoll(thread.id, {
    assistant_id: myAssistant.id,
  });

  const messages = await openai.beta.threads.messages.list(thread.id, {
    run_id: run.id,
  });

  console.log(messages);

  // const message = messages.data.pop()!;
  const message = messages.data[messages.data.length - 1];
  if (message.content[0].type === 'text') {
    const { text } = message.content[0];
    const { annotations } = text;
    const citations = [];

    let index = 0;
    for (let annotation of annotations) {
      text.value = text.value.replace(annotation.text, '[' + index + ']');
      const { file_citation } = annotation;
      if (file_citation) {
        const citedFile = await openai.files.retrieve(file_citation.file_id);
        citations.push('[' + index + ']' + citedFile.filename);
      }
      index++;
    }

    console.log(text.value);
    console.log(citations.join('\n'));
  }
}

createAssistant();

// async function createAssistant() {
//   try {
//     return myAssistant;
//   } catch (error) {
//     console.error('Error creating assistant:', error);
//     throw error;
//   }
// }

// Actually call the function when the script loads
// createAssistant()
//   .then((assistant) => {
//     console.log('Assistant creation complete:', assistant);
//   })
//   .catch((error) => {
//     console.error('Failed to create assistant:', error);
//   });
