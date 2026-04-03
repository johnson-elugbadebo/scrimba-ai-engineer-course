// Populating Database

import { openai, supabase } from './config.js';
import podcasts from './content.js';
const content = ['Beyond Mars: speculating life on distant planets.', "Jazz under stars: a night in New Orleans' music scene.", 'Mysteries of the deep: exploring uncharted ocean caves.', 'Rediscovering lost melodies: the rebirth of vinyl culture.', 'Tales from the tech frontier: decoding AI ethics.'];

async function main(input) {
  const data = await Promise.all(
    input.map(async (textChunk) => {
      const embeddingResponse = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: textChunk,
        encoding_format: 'float',
      });

      return { content: textChunk, embedding: embeddingResponse.data[0].embedding };

      // Insert content and embedding into Supabase one row at a time
      // await supabase.from('documents').insert(data);
      // console.log(data);
    })
  );
  // Insert content and embedding into Supabase all rows at same time
  await supabase.from('documents').insert(data);
  console.log('Embedding and storing in database complete!');
}

// main(podcasts);
