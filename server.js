// server.js
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const path = require("path");
const cors = require("cors");

const app = express();
connectDB();
app.use(cors());

app.use(express.json());
app.use("/api/content", require("./routes/contentroutes"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// require("dotenv").config();
// const express = require("express");
// const connectDB = require("./src/models/db");
// const dailyJob = require("./jobs/dailyjob");
// const contentRoutes = require("./src/routes/contentroutes");

// async function main() {
//   await connectDB();
//   dailyJob.start();

//   const app = express();
//   app.use(express.json());

//   app.use("/api/content", contentRoutes);

//   app.post("/manual-run", async (_, res) => {
//     await dailyJob.runNow();
//     res.json({ success: true });
//   });

//   app.listen(process.env.PORT, () =>
//     console.log(`Listening on port ${process.env.PORT}`)
//   );
// }

// main().catch((err) => console.error(err));
