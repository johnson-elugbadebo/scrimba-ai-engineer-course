import OpenAI from 'openai';
const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

const imgURL = 'https://scrimba.com/op/assets/A2BYeyUZqHze46YULUEUrKbSHigjTEVsc8JypsQkvLhVN2qjPbfTaBAwEitScEjVfrzzx3MDpq2cPhehzAMeTfhskypoKQqm7bvBjytK7PPXr7nEejj4iiqQsx4XTXDvgwGP.jpeg';
const imgURL2 = 'https://scrimba.com/op/assets/A2BYeyUYfEuzJSHXccBzERmEeKihFxB3zous8wHAHpezzZXZMUdEAE4bGDSwiJxvA6zpVxKEfCN3Mbpt8eHUAFj2Dsb1zF5KjDEAdjLw4Z88AosMWWupnTkhdeEY11FU1zgq.jpeg';

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [
    {
      role: 'user',
      content: [
        { type: 'text', text: "What's the difference between these two types of cheese?" },
        {
          type: 'image_url',
          image_url: {
            url: imgURL,
          },
        },
        {
          type: 'image_url',
          image_url: {
            url: imgURL2,
          },
        },
      ],
    },
  ],
});
console.log(response.choices[0]);

document.body.innerHTML = `
  <img src="${imgURL}" alt="Cheese">
  <img src="${imgURL2}" alt="Cheese">
`;
