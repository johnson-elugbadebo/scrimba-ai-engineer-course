// import { pipeline } from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.8.0';
// import { pipeline } from '@huggingface/transformers';
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.1';

// Configure environment to use local models
env.allowLocalModels = false; // Set to false to force CDN usage
env.useBrowserCache = true; // Enable caching

async function main() {
  // Reference the elements that we will need
  const status = document.getElementById('status');
  const image = document.getElementById('image');
  // Load model and create a new object detection pipeline
  status.textContent = 'Loading model...';
  try {
    const detector = await pipeline('object-detection', 'Xenova/yolos-tiny');

    // Wait for the image to load completely
    // await new Promise((resolve) => {
    //   if (image.complete) {
    //     resolve();
    //   } else {
    //     image.onload = resolve;
    //   }
    // });

    // Convert image to proper format
    // const canvas = document.createElement('canvas');
    // const ctx = canvas.getContext('2d');
    // canvas.width = image.naturalWidth;
    // canvas.height = image.naturalHeight;
    // ctx.drawImage(image, 0, 0);

    // Get image data URL
    // const imageData = canvas.toDataURL('image/jpeg');
    status.textContent = 'Detecting Objects...';

    const results = await detector(image.src, {
      threshold: 0.5,
      percentage: true,
    });

    console.log(results);
    status.textContent = 'Done!';

    // Optional: Draw bounding boxes
    results.forEach(({ box, label, score }) => {
      const { xmin, ymin, xmax, ymax } = box;
      console.log(`Found ${label} (${Math.round(score * 100)}%) at [${xmin}, ${ymin}, ${xmax}, ${ymax}]`);
    });
  } catch (error) {
    console.log('Error:', error);
    status.textContent = 'Error occurred while loading the model.';
  }
}

main();
