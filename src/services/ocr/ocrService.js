const vision = require('@google-cloud/vision');
const client = new vision.ImageAnnotatorClient();

exports.extractTextFromImage = async (imageBuffer) => {
  const [result] = await client.textDetection(imageBuffer);
  return result.fullTextAnnotation?.text || '';
};