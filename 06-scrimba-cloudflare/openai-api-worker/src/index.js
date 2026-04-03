/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

import OpenAI from 'openai';

const corsHeaders = {
	// all domains are allowed with '*'
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'POST, OPTIONS',
	'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
	async fetch(request, env, ctx) {
		// Handle CORS preflight requests
		if (request.method === 'OPTIONS') {
			return new Response(null, { headers: corsHeaders });
		}

		// Only process POST requests
		if (request.method !== 'POST') {
			return new Response(JSON.stringify({ error: `${request.method} Method not allowed` }), { status: 405, headers: corsHeaders });
		}

		const client = new OpenAI({
			apiKey: env.OPENAI_API_KEY, // This is the default and can be omitted
			// dangerouslyAllowBrowser: true,
			baseURL: 'https://gateway.ai.cloudflare.com/v1/dcdd38e6ac8669b3994ca4d75fd7be50/scrimba-dodgy-dave/openai',
		});

		try {
			const messages = await request.json();
			const chatCompletion = await client.chat.completions.create({
				model: 'gpt-4',
				messages: messages,
				// max_tokens: 150, // default: inf,
				temperature: 1.1,
				// stop: ['\n'],
				presence_penalty: 0,
				frequency_penalty: 0,
			});
			const response = chatCompletion.choices[0].message;
			return new Response(JSON.stringify(response), { headers: corsHeaders });
		} catch (e) {
			return new Response(JSON.stringify({ error: e.message }), { status: 500, headers: corsHeaders });
		}
	},
};
