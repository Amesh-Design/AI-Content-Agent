const express = require("express");
const router = express.Router();
const { generateContent } = require("../services/openaiService");
const { fetchHolidays } = require("../services/calendarificService");
const { generateCustomContent } = require("../services/specialday");

// routes
router.get("/generate", async (req, res) => {
  const { platform = "instagram", date } = req.query;

  if (!date) {
    return res
      .status(400)
      .json({ error: "Missing required 'date' query param (YYYY-MM-DD)" });
  }

  try {
    const requestedYear = new Date(date).getFullYear();
    const holidays = await fetchHolidays(requestedYear);

    // Match holiday by exact date
    const holiday = holidays.find((h) => h.date.iso === date);

    if (!holiday) {
      return res.status(404).json({ error: `No holiday found on ${date}` });
    }

    const content = await generateContent(holiday, platform);

    res.json({
      ...holiday,
      content,
    });
  } catch (err) {
    console.error("Error in /generate:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.get("/generate/custom", async (req, res) => {
  const { platform = "instagram", date, name, description } = req.query;

  if (!date || !name) {
    return res.status(400).json({
      error: "Missing required 'date' and 'specialName' query parameters",
    });
  }

  try {
    // Construct a fake holiday object to maintain consistency
    const customHoliday = {
      name: name,
      date: { iso: date },
      description: description || "Custom holiday description",
    };

    // Use same content generation logic
    const content = await generateCustomContent(customHoliday, platform);

    res.json({
      ...customHoliday,
      content,
    });
  } catch (err) {
    console.error("Error in /generate/custom:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
