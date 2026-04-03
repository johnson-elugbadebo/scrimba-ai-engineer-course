// import { CharacterTextSplitter } from '@langchain/textsplitters';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';

// LangChain text splitter
async function splitDocument() {
  const response = await fetch('podcasts.txt');
  const text = await response.text();
  //console.log(text);

  // const textSplitter = new CharacterTextSplitter({
  //   separator: ' ',
  //   chunkSize: 150, // characters
  //   chunkOverlap: 15, // overlap of characters of adjacent chunks
  // });

  const recursiveTextSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 150, // characters
    chunkOverlap: 15, // overlap of characters of adjacent chunks
  });

  const output = await recursiveTextSplitter.createDocuments([text]);
  console.log(output);
}

splitDocument();
