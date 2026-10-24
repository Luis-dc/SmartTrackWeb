import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
  } from 'chart.js'
  
  import { Doughnut } from 'react-chartjs-2'
  
  
  ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
  )
  
  
  function PredictionRiskChart({
    summary
  }) {
    const verde =
      Number(summary?.verde || 0)
  
    const amarillo =
      Number(summary?.amarillo || 0)
  
    const rojo =
      Number(summary?.rojo || 0)
  
    const total =
      verde + amarillo + rojo
  
  
    const chartData = {
      labels: [
        'Verde',
        'Amarillo',
        'Rojo'
      ],
  
      datasets: [
        {
          data: [
            verde,
            amarillo,
            rojo
          ],
  
          backgroundColor: [
            '#22c55e',
            '#f59e0b',
            '#ef4444'
          ],
  
          borderColor: [
            '#ffffff',
            '#ffffff',
            '#ffffff'
          ],
  
          borderWidth: 2,
  
          hoverOffset: 8
        }
      ]
    }
  
  
    const options = {
      responsive: true,
  
      maintainAspectRatio: false,
  
      cutout: '68%',
  
      plugins: {
        legend: {
          display: false
        },
  
        tooltip: {
          callbacks: {
            label(context) {
              const value =
                Number(context.raw || 0)
  
              const percentage =
                total > 0
                  ? (
                      value /
                      total *
                      100
                    ).toFixed(2)
                  : '0.00'
  
              return `${context.label}: ${value.toLocaleString()} (${percentage}%)`
            }
          }
        }
      }
    }
  
  
    return (
      <Doughnut
        data={chartData}
        options={options}
      />
    )
  }
  
  
  export default PredictionRiskChart