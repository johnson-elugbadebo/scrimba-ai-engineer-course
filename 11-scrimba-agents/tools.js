export async function getCurrentWeather({ location, unit = 'fahrenheit' }) {
  // console.log('location:', location);
  // console.log('unit:', unit);

  const weather = {
    location,
    temperature: '72',
    unit,
    forecast: 'sunny',
  };
  return JSON.stringify(weather);
}

export async function getLocation() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const text = await response.json();
    // console.log(JSON.stringify(text));
    return JSON.stringify(text);
  } catch (err) {
    console.log(err);
  }
}

export const tools = [
  {
    type: 'function',
    function: {
      name: 'getCurrentWeather',
      description: 'Get current weather for a given location.',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The location from where to get the weather',
          },
          unit: {
            type: 'string',
            enum: ['celsius', 'fahrenheit'],
          },
          required: ['location'],
        },

        additionalProperties: false,
      },
      strict: true,
    },
  },
  {
    type: 'function',
    function: {
      name: 'getLocation',
      description: 'Get current location.',
      parameters: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      strict: true,
    },
  },
];

export const toolsBeta = [
  {
    type: 'function',
    function: {
      function: getCurrentWeather,
      // description: 'Get current weather for a given location.',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The location from where to get the weather',
          },
          unit: {
            type: 'string',
            enum: ['celsius', 'fahrenheit'],
          },
          // required: ['location'],
        },
        // additionalProperties: false,
      },
      // strict: true,
    },
  },
  {
    type: 'function',
    function: {
      function: getLocation,
      // description: 'Get current location.',
      parameters: {
        type: 'object',
        properties: {},
        // additionalProperties: false,
      },
      // strict: true,
    },
  },
];
