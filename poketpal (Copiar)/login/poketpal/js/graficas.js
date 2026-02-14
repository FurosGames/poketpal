// Configuración global de Chart.js
Chart.defaults.color = "#9CA3AF";
Chart.defaults.borderColor = "rgba(255, 255, 255, 0.05)";

// Gráfico de Tendencias del Mercado
const trendCtx = document.getElementById("trendChart").getContext("2d");
new Chart(trendCtx, {
  type: "line",
  data: {
    labels: ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN"],
    datasets: [
      {
        data: [95000, 102000, 98000, 115000, 108000, 124500],
        borderColor: "#8A2BE2",
        backgroundColor: "rgba(138, 43, 226, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#8A2BE2",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: {
          callback: function (value) {
            return "$" + value / 1000 + "k";
          },
        },
      },
      x: {
        grid: { display: false },
      },
    },
  },
});

// Gráfico de Gastos Mensuales
const expensesCtx = document.getElementById("expensesChart").getContext("2d");
new Chart(expensesCtx, {
  type: "bar",
  data: {
    labels: ["ENE", "FEB", "MAR", "ABR", "MAY"],
    datasets: [
      {
        data: [2800, 3100, 2900, 3400, 3200],
        backgroundColor: function (context) {
          const index = context.dataIndex;
          return index === 4 ? "#8A2BE2" : "rgba(138, 43, 226, 0.3)";
        },
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: {
          callback: function (value) {
            return "$" + value / 1000 + "k";
          },
        },
      },
      x: {
        grid: { display: false },
      },
    },
  },
});

// Gráfico de Distribución (Donut)
const distributionCtx = document
  .getElementById("distributionChart")
  .getContext("2d");
new Chart(distributionCtx, {
  type: "doughnut",
  data: {
    labels: ["Acciones", "Cripto", "Bonos"],
    datasets: [
      {
        data: [45, 35, 20],
        backgroundColor: ["#8A2BE2", "#EC4899", "#3B82F6"],
        borderWidth: 0,
        cutout: "75%",
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
  },
});

// Sparklines
function createSparkline(canvasId, data, color) {
  const ctx = document.getElementById(canvasId).getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["", "", "", "", "", "", ""],
      datasets: [
        {
          data: data,
          borderColor: color,
          borderWidth: 2,
          fill: false,
          tension: 0.4,
          pointRadius: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { display: false },
        x: { display: false },
      },
    },
  });
}

createSparkline("sparkline1", [85, 88, 87, 92, 95, 93, 98], "#00ff88");
createSparkline("sparkline2", [70, 75, 73, 80, 85, 88, 92], "#00ff88");
createSparkline("sparkline3", [95, 93, 94, 92, 90, 88, 87], "#ff4444");
