const express = require("express");
const dotenv = require("dotenv");
const cron = require("node-cron");

const { generateWeeklyContent } = require("./scripts/contentgenerator");
const contentRoutes = require("./routes/content");

dotenv.config();
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from Node.js!");
});
app.use("/content", contentRoutes);

cron.schedule("0 7 * * 0", () => {
  generateWeeklyContent();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
