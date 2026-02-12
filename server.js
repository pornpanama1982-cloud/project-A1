const express = require("express");
const axios = require("axios");
const cors = require("cors");
const https = require("https");

const app = express();
app.use(cors());

// กัน SSL error (บางครั้ง API ภายนอกมีปัญหา certificate)
const httpsAgent = new https.Agent({
  rejectUnauthorized: false
});

// ===============================
// ดึงข้อมูลรายสถานี
// ===============================
app.get("/api/station/:id", async (req, res) => {
  try {
    const stationID = req.params.id.toLowerCase();

    const response = await axios.get(
      "https://air4thai.pcd.go.th/services/getNewAQI_JSON.php",
      { httpsAgent }
    );

    if (!response.data || !response.data.stations) {
      return res.status(500).json({ error: "โครงสร้างข้อมูล API เปลี่ยน" });
    }

    const station = response.data.stations.find(
      s => s.stationID.toLowerCase() === stationID
    );

    if (!station) {
      return res.status(404).json({ error: "ไม่พบสถานีนี้" });
    }

    const pm = Number(station.AQILast?.PM25?.value) || 0;

    // สร้างข้อมูลย้อนหลัง 7 ค่า (จำลอง)
    const fakeHistory = Array.from({ length: 7 }, (_, i) => ({
      PM25: pm + Math.floor(Math.random() * 10 - 5),
      DATETIMEDATA: new Date(
        Date.now() - i * 24 * 60 * 60 * 1000
      ).toISOString()
    }));

    res.json(fakeHistory);

  } catch (err) {
    console.error("Station error:", err.message);
    res.status(500).json({ error: "โหลดข้อมูลสถานีไม่ได้" });
  }
});

// ===============================
// route ทดสอบว่า server ทำงานไหม
// ===============================
app.get("/", (req, res) => {
  res.send("Air4Thai API is running 🚀");
});

// ===============================
// ใช้ PORT ของ Render
// ===============================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
