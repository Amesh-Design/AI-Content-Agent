import fs from "fs";
import path from "path";
import { config as dotenvConfig } from "dotenv";
import { OpenAI } from "openai";

dotenvConfig();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const config = JSON.parse(fs.readFileSync("./config/config.json", "utf-8"));

async function generateWeeklyContent() {
  const prompt = `Create a 7-day social media content plan about "${config.niche}" with a "${config.tone}" tone. Format the response as a JSON array with fields: "day", "platform", and "content".`;

  try {
    const chatCompletion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    });

    const contentPlan = chatCompletion.choices[0].message.content;

    const fileName = `./plans/week-${
      new Date().toISOString().split("T")[0]
    }.json`;
    fs.writeFileSync(fileName, contentPlan);
    console.log("✅ Weekly content saved to:", fileName);
  } catch (error) {
    console.error("❌ Error generating content:", error.message);
  }
}

generateWeeklyContent();
