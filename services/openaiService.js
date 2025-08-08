const axios = require("axios");
const fs = require("fs");
const path = require("path");
const OpenAI = require("openai");
const FormData = require("form-data");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const MIDJOURNEY_API_KEY = process.env.MIDJOURNEY_API_KEY;
const MIDJOURNEY_API_URL = "https://api.vyro.ai/v1/imagine/api/generations";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID; // e.g., "@your_channel" or "-100xxxxxxxxxx"

/**
 * Send image and caption to Telegram channel
 */
async function generateContent(
  { name, type, description, country },
  platform = "instagram"
) {
  const prompt = `Write an engaging ${platform} post about "${name}" (${type}) in ${country.name}. Add 3 relevant hashtags.`;
  console.log("Generating content with prompt:", prompt);

  // ✅ Generate text from OpenAI
  const textResponse = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You write viral social media content." },
      { role: "user", content: prompt },
    ],
    max_tokens: 150,
    temperature: 0.7,
  });

  const postText = textResponse.choices[0].message.content.trim();

  // ✅ Generate image from Midjourney API
  const imagePrompt = `Create an artistic illustration for "${name}", celebrated in india. This is a ${type[0].toLowerCase()} reflecting ${description}. Design it in a modern, minimalistic style suitable for a ${platform} post. Use colors, symbols, and elements culturally relevant india`;

  const formData = new FormData();
  formData.append("prompt", imagePrompt);
  formData.append("style_id", "122");
  formData.append("aspect_ratio", "1:1");
  formData.append("cfg", "5");
  formData.append("seed", "1");
  formData.append("high_res_results", "1");

  let imageUrl = null;

  try {
    const response = await axios.post(MIDJOURNEY_API_URL, formData, {
      headers: {
        ...formData.getHeaders(),
        Authorization: `Bearer ${MIDJOURNEY_API_KEY}`,
      },
      responseType: "arraybuffer",
    });

    // Save image to local file
    const buffer = Buffer.from(response.data);
    const fileName = `image_${Date.now()}.jpg`;
    const uploadsDir = path.join(__dirname, "../uploads");

    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir);
    }

    const filePath = path.join(uploadsDir, fileName);
    fs.writeFileSync(filePath, buffer);

    // For reference if needed
    imageUrl = `/uploads/${fileName}`;
  } catch (error) {
    console.error("Midjourney API image generation error:", error.message);
  }

  return {
    text: postText,
    imageUrl,
  };
}

module.exports = { generateContent };
