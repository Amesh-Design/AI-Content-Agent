// const GeneratedContent = require('../models/generatedcontent');
// const { fetchHolidays } = require('../services/calendarificService');
// const { generateContent } = require('../services/openaiService');

// exports.generateAndSaveContent = async (req, res) => {
//   try {
//     const holidays = await fetchHolidays();
//     const today = new Date().toISOString().split('T')[0];
//     const todayHoliday = holidays.find(h => h.date === today);

//     if (!todayHoliday) {
//       return res.status(404).json({ message: 'No special event today' });
//     }

//     const content = await generateContent(todayHoliday, req.query.platform || 'instagram');

//     const saved = await GeneratedContent.create({
//       ...todayHoliday,
//       content,
//       platform: req.query.platform || 'instagram',
//     });

//     res.status(201).json(saved);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.getAllContent = async (req, res) => {
//   const data = await GeneratedContent.find().sort({ createdAt: -1 });
//   res.json(data);
// };



// async function postToTelegram({ caption }) {
//   console.log("📤 Sending to Telegram...");

//   // const fullPath = path.join(__dirname, "../uploads", fileName);
//   const form = new FormData();
//   form.append("chat_id", CHANNEL_ID);
//   // form.append("photo", fs.createReadStream(fullPath));

//   form.append("caption", caption);
//   form.append("parse_mode", "HTML");

//   try {
//     const response = await axios.post(
//       `https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`,
//       form,
//       { headers: form.getHeaders() }
//     );
//     console.log("✅ Posted to Telegram:", response.data);
//   } catch (err) {
//     console.log("❌ Error posting to Telegram:", err.message);
//     console.error(
//       "❌ Error posting to Telegram:",
//       err.response?.data || err.message
//     );
//   }
// }
