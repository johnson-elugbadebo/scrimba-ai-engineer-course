import { HfInference } from '@huggingface/inference';

// Create your Hugging Face Token: https://huggingface.co/settings/tokens
// Set your Hugging Face Token: https://scrimba.com/dashboard#env
// Learn more: https://scrimba.com/links/env-variables
const hf = new HfInference(import.meta.env.VITE_HF_TOKEN);

// console.log(hf);

// Hugging Face Inference API docs: https://huggingface.co/docs/huggingface.js/inference/README

// Text generation
const textToGenerate = 'The definition of machine learning inference is ';

// const response = await hf.textGeneration({
//   inputs: textToGenerate,
//   model: 'HuggingFaceH4/zephyr-7b-beta',
// });

// Text classification
const textToClassify = "I just bought a new camera. It's been a real dissapointment.";

// const response = await hf.textClassification({
//   inputs: textToClassify,
//   model: 'distilbert/distilbert-base-uncased-finetuned-sst-2-english',
// });

// console.log(response);

// Text translation
// https://huggingface.co/facebook/mbart-large-50-many-to-many-mmt#languages-covered
const textToTranslate = "It's an exciting time to be an AI engineer";

// const textTranslationResponse = await hf.translation({
//   model: 'facebook/mbart-large-50-many-to-many-mmt',
//   inputs: textToTranslate,
//   parameters: {
//     src_lang: 'en_XX',
//     tgt_lang: 'es_XX',
//   },
// });

// const translation = textTranslationResponse.translation_text;
// console.log('\ntranslation:\n');
// console.log(translation);

// Text to Speech
const text = "It's an exciting time to be an A.I. engineer.";
// const response = await hf.textToSpeech({
//   model: 'espnet/kan-bayashi_ljspeech_vits',
//   inputs: text,
// });

// console.log(response);

// const audioElement = document.getElementById('speech');
// const speechUrl = URL.createObjectURL(response);
// audioElement.src = speechUrl;

// Image to Image
const model = 'ghoskno/Color-Canny-Controlnet-model';
const oldImageUrl = './images/old-photo.jpeg';

const oldImageResponse = await fetch(oldImageUrl);
const oldImageBlob = await oldImageResponse.blob();

const prompt = `An elderly couple walks together on a gravel path with green
grass and trees on each side. Wearing neutral-colored clothes, they face away
 from the camera as they carry their bags.`;

// const newImageBlob = await hf.imageToImage({
//   model: model,
//   inputs: oldImageBlob,
//   parameters: {
//     prompt: prompt,
//     negative_prompt: 'Black and white photo. text, bad anatomy, blurry, low quality',
//     strength: 0.85,
//   },
// });

// const newImageBase64 = await blobToBase64(newImageBlob);
// const newImage = document.getElementById('new-image');
// newImage.src = newImageBase64;
