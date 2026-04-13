/* ============================================================
   ARNYS — CHARTS (Chart.js)
   ============================================================ */

function getThemeColors() {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    primary: dark ? '#3fa8a4' : '#1a7875',
    warning: dark ? '#d47830' : '#b05a10',
    success: dark ? '#5aa83e' : '#3d7a2a',
    error: dark ? '#d04050' : '#a02030',
    gold: dark ? '#e0b830' : '#c49a00',
    text: dark ? '#e8e4de' : '#2a2218',
    textMuted: dark ? '#8a8278' : '#6e6558',
    border: dark ? '#3a3428' : '#d8d3c9',
    surface: dark ? '#1c1814' : '#faf8f5',
    surface2: dark ? '#221e19' : '#ffffff',
    espresso: dark ? '#c49066' : '#5c3d1e',
  };
}

const CHART_DEFAULTS = {
  font: 'DM Sans',
  fontMono: 'DM Mono',
};

function initCharts() {
  Chart.defaults.font.family = CHART_DEFAULTS.font;
  const c = getThemeColors();

  // ——— REVENUE FORECAST CHART ———
  const revenueCtx = document.getElementById('chart-revenue');
  if (revenueCtx) {
    window.chartRevenue = new Chart(revenueCtx, {
      type: 'bar',
      data: {
        labels: ['Low (Nov–Apr)', 'Shoulder (May,Oct)', 'High (Jun,Sep)', 'Peak (Jul–Aug)'],
        datasets: [
          {
            label: 'Monthly Revenue (€)',
            data: [780, 2600, 4400, 8750],
            backgroundColor: [c.border, c.gold, c.primary, c.success],
            borderRadius: 6,
            borderSkipped: false,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 600 },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => `€${ctx.parsed.y.toLocaleString()}/month`,
            }
          }
        },
        scales: {
          x: {
            grid: { color: c.border, lineWidth: 1 },
            ticks: { color: c.textMuted, font: { size: 11 } },
          },
          y: {
            grid: { color: c.border },
            ticks: {
              color: c.textMuted,
              font: { size: 11 },
              callback: v => `€${v.toLocaleString()}`
            },
            beginAtZero: true,
          }
        }
      }
    });
  }

  // ——— FUND SCENARIOS CHART ———
  const fundCtx = document.getElementById('chart-fund-scenarios');
  if (fundCtx) {
    const fx = window.ARNYS_STATE ? window.ARNYS_STATE.fxRate : 0.570;
    window.chartFund = new Chart(fundCtx, {
      type: 'bar',
      data: {
        labels: ['Thin ($15k)', 'Working ($20k)', 'Comfortable ($25k)', 'Strong ($30k)'],
        datasets: [
          {
            label: 'Group EUR at ' + fx.toFixed(3),
            data: [15000 * 3 * fx, 20000 * 3 * fx, 25000 * 3 * fx, 30000 * 3 * fx],
            backgroundColor: [c.error, c.warning, c.primary, c.success],
            borderRadius: 6,
            borderSkipped: false,
          },
          {
            label: 'Min. Required (€24,220)',
            data: [24220, 24220, 24220, 24220],
            type: 'line',
            borderColor: c.error,
            borderDash: [5, 4],
            pointRadius: 0,
            borderWidth: 2,
            fill: false,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            labels: { color: c.textMuted, font: { size: 11 }, boxWidth: 12 }
          },
          tooltip: {
            callbacks: {
              label: ctx => ctx.dataset.type === 'line'
                ? `Min: €24,220`
                : `€${Math.round(ctx.parsed.y).toLocaleString()}`
            }
          }
        },
        scales: {
          x: {
            grid: { color: c.border },
            ticks: { color: c.textMuted, font: { size: 11 } }
          },
          y: {
            grid: { color: c.border },
            ticks: {
              color: c.textMuted,
              font: { size: 11 },
              callback: v => `€${(v/1000).toFixed(0)}k`
            },
            beginAtZero: true,
          }
        }
      }
    });
  }
}

function updateChartTheme() {
  const c = getThemeColors();
  [window.chartRevenue, window.chartFund].forEach(chart => {
    if (!chart) return;
    chart.options.scales.x.grid.color = c.border;
    chart.options.scales.x.ticks.color = c.textMuted;
    chart.options.scales.y.grid.color = c.border;
    chart.options.scales.y.ticks.color = c.textMuted;
    chart.update();
  });
}
