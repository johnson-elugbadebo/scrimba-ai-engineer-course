import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // This is the default and can be omitted
  dangerouslyAllowBrowser: true,
});

const image = await client.images.generate({
  model: 'dall-e-3',
  prompt: 'A steampunk city with gear-driven machines, airships docked atop buildings, and streets lit by gas lamps, set in a vast canyon.',
  n: 1,
  size: '1024x1792',
  quality: 'hd',
  style: 'natural',
  // response_format: 'b64_json',
});

document.body.innerHTML = `<img src="${image.data[0].url}" alt="${image.data[0].revised_prompt}">`;

console.log(image.data);
