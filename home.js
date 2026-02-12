const currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
  window.location.href = "login.html";
}

let pmData = [];
let pmLabels = [];
let pmChart;

const STATION_ID = "13t";

// ===============================
document.addEventListener("DOMContentLoaded", async () => {

  const ctx = document.getElementById("pmChart").getContext("2d");

  pmChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: [],
      datasets: [{
        label: "PM2.5 (7 วันล่าสุด)",
        data: [],
        backgroundColor: []
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          min: 0,
          max: 150,
          ticks: { stepSize: 10 }
        }
      }
    }
  });

  await loadStationData();
});

// ===============================
async function loadStationData() {
  try {

    const res = await fetch(`http://localhost:3000/api/station/${STATION_ID}`);

    if (!res.ok) throw new Error("Server error");

    const data = await res.json();

    if (!Array.isArray(data) || !data.length) {
      document.getElementById("pmValue").innerText = "--";
      document.getElementById("pmStatus").innerText = "ไม่มีข้อมูล";
      return;
    }

    const sorted = data
      .filter(d => !isNaN(Number(d.PM25)))
      .sort((a, b) => new Date(a.DATETIMEDATA) - new Date(b.DATETIMEDATA));

    if (!sorted.length) {
      document.getElementById("pmStatus").innerText = "ไม่มีค่า PM2.5";
      return;
    }

    // 🔥 ค่าล่าสุด
    const latest = sorted[sorted.length - 1];
    const pm = Math.round(Number(latest.PM25));

    updatePM(pm);

    document.getElementById("pmStatus").innerText =
      `อัปเดตล่าสุด: ${latest.DATETIMEDATA}`;

    // 🔥 7 วันล่าสุด (กราฟ)
    const last7 = sorted.slice(-7);

    pmLabels = last7.map(d => d.DATETIMEDATA.slice(5));
    pmData = last7.map(d => Number(d.PM25));

    pmChart.data.labels = pmLabels;
    pmChart.data.datasets[0].data = pmData;
    pmChart.data.datasets[0].backgroundColor = pmData.map(getPMColor);
    pmChart.update();

    // 🔥 แสดงประวัติในตาราง
    renderHistory(sorted);

  } catch (err) {
    console.error("โหลดข้อมูลล้มเหลว:", err);
    document.getElementById("pmStatus").innerText = "โหลดข้อมูลไม่ได้";
  }
}

// ===============================
function renderHistory(data) {

  const table = document.getElementById("history");
  table.innerHTML = "";

  data.slice().reverse().forEach(item => {

    const pm = Number(item.PM25);
    const date = new Date(item.DATETIMEDATA);

    const time = date.toLocaleTimeString("th-TH");

    let status = "";
    if (pm <= 25) status = "ดีมาก";
    else if (pm <= 37) status = "ดี";
    else if (pm <= 50) status = "ปานกลาง";
    else if (pm <= 90) status = "เริ่มมีผลกระทบ";
    else status = "อันตราย";

    const row = `
      <tr>
        <td>${time}</td>
        <td>${pm}</td>
        <td>${status}</td>
      </tr>
    `;

    table.innerHTML += row;
  });
}

// ===============================
function updatePM(pm) {
  const card = document.getElementById("pmCard");
  const value = document.getElementById("pmValue");

  value.innerText = pm;
  card.className = "pm-card";

  if (pm <= 25) card.classList.add("good-very");
  else if (pm <= 37) card.classList.add("good");
  else if (pm <= 50) card.classList.add("medium");
  else if (pm <= 90) card.classList.add("bad");
  else card.classList.add("very-bad");
}

// ===============================
function getPMColor(pm) {
  if (pm <= 25) return "#2ecc71";
  if (pm <= 37) return "#a3e635";
  if (pm <= 50) return "#facc15";
  if (pm <= 90) return "#fb923c";
  return "#ef4444";
}

// ===============================
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
