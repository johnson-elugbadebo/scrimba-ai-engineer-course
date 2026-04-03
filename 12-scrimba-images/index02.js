import OpenAI from 'openai';
const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

const form = document.querySelector('#posterForm');
const movieTitle = document.querySelector('#movie-title');
const artStyles = document.querySelector('#art-styles');
const posterOutput = document.querySelector('#poster-output');

/*
  Image generation project requirements:
    - Create a prompt from the movie title and art style submitted by the user
    - Use the image generations endpoint to provide `dall-e-3`
      or `dall-e-2` the prompt created by the form submission
    - Display the final poster image within the `posterOutput` div

  Stretch goals:
    - On submit, display text describing the image being generated
    - Provide user feedback when any errors occur
*/

form.addEventListener('submit', function (event) {
  event.preventDefault();
  posterOutput.innerHTML = `Generating poster for "${movieTitle.value.trim()}" in the style of ${artStyles.value}...`;
  const prompt = `An imaginative poster inspired by the movie "${movieTitle.value.trim()}", rendered in the ${artStyles.value} art style.`;
  // console.log(prompt);
  generatePoster(prompt);
  form.reset();
});

async function generatePoster(prompt) {
  try {
    const image = await client.images.generate({
      model: 'dall-e-3',
      prompt: prompt,
      // n: 1,
      // size: '1024x1792',
      // quality: 'hd',
      // style: 'natural',
      // response_format: 'b64_json',
    });
    const imgURL = image.data[0].url;
    posterOutput.innerHTML = `<img src="${imgURL}" alt="Imaginative movie poster inspired by art.">`;
  } catch (error) {
    console.error(error);
    posterOutput.innerHTML = 'Sorry, an error occurred while generating the poster.';
  }
}
