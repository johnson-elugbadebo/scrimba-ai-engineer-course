import { openai, supabase } from './config.js';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';

/*
  Challenge: Text Splitters, Embeddings, and Vector Databases!
    1. Use LangChain to split the content in movies.txt into smaller chunks.
    2. Use OpenAI's Embedding model to create an embedding for each chunk.
    3. Insert all text chunks and their corresponding embedding
       into a Supabase database table.
 */

/* Split movies.txt into text chunks.
Return LangChain's "output" – the array of Document objects. */
async function splitDocument(document) {
  try {
    const response = await fetch(document);
    // Check if fetch request was successful
    if (!response.ok) {
      throw new Error('Network response was not ok.');
    }
    const text = await response.text();
    const recursiveTextSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 250, // characters
      chunkOverlap: 35, // overlap of characters of adjacent chunks
    });
    const output = await recursiveTextSplitter.createDocuments([text]);
    return output;
  } catch (error) {
    console.error('There was an issue with splitting text');
    // Error will be caught by the createAndStoreEmbeddings function so it doesn't fire
    throw error;
  }
}

/* Create an embedding from each text chunk.
Store all embeddings and corresponding text in Supabase. */
async function createAndStoreEmbeddings() {
  try {
    const chunkData = await splitDocument('movies.txt');
    // console.log(chunkData);

    const data = await Promise.all(
      chunkData.map(async (textChunk) => {
        const embeddingResponse = await openai.embeddings.create({
          model: 'text-embedding-3-small',
          input: textChunk.pageContent,
          encoding_format: 'float',
        });

        return { content: textChunk.pageContent, embedding: embeddingResponse.data[0].embedding };
      })
    );
    // Insert content and embedding into Supabase all rows at same time
    const { error } = await supabase.from('movies').insert(data);
    if (error) {
      throw new Error('Issue inserting data into the database.');
    }
    console.log('SUCCESS!');
    // console.log('Embedding and storing in database complete!');
  } catch (error) {
    console.error('ERROR: ' + error.message);
  }
}
createAndStoreEmbeddings();
