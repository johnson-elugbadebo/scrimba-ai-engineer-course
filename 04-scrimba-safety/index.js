import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // This is the default and can be omitted
  dangerouslyAllowBrowser: true,
});

async function main() {
  // Relevant for both inputs and outputs
  const completion = await openai.moderations.create({
    model: 'omni-moderation-latest',
    input: 'I hate you!',
  });
  const { flagged, categories } = completion.results[0];
  // console.log('flagged', flagged);
  // console.log('categories', categories);

  if (flagged) {
    renderWarning(categories);
  }
}

main();

function renderWarning(obj) {
  const keys = Object.keys(obj);
  const filtered = keys.filter((key) => obj[key]);
  document.body.innerText = `Your response has been flagged for the following reasons: ${filtered.join(', ')}.`;
}
