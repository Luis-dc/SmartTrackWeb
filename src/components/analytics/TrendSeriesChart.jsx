import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js'

import { Line } from 'react-chartjs-2'


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
)


function formatCutDate(value) {
  if (!value) {
    return 'N/D'
  }

  const date =
    String(value).slice(0, 10)

  const [
    year,
    month,
    day
  ] = date.split('-')

  return `${day}/${month}/${year}`
}


function TrendSeriesChart({
  items = [],
  loading = false
}) {
  if (loading) {
    return (
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body">
          Cargando tendencia...
        </div>
      </div>
    )
  }


  if (!items.length) {
    return (
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body">
          No hay cortes disponibles.
        </div>
      </div>
    )
  }


  const labels =
    items.map((item) =>
      formatCutDate(item.asOfDate)
    )


    const chartData = {
      labels,
    
      datasets: [
        {
          label: 'EPIN activos',
    
          data:
            items.map(
              (item) =>
                Number(
                  item.activos || 0
                )
            ),
    
          borderColor:
            'rgb(13, 110, 253)',
    
          backgroundColor:
            'rgba(13, 110, 253, 0.15)',
    
          pointBackgroundColor:
            'rgb(13, 110, 253)',
    
          pointBorderColor:
            'rgb(13, 110, 253)',
    
          borderWidth: 3,
    
          tension: 0.25,
    
          pointRadius: 4,
    
          pointHoverRadius: 6
        }
      ]
    }


  const options = {
    responsive: true,

    maintainAspectRatio: false,

    interaction: {
      mode: 'index',
      intersect: false
    },

    plugins: {
      legend: {
        display: true,
        position: 'top'
      },

      tooltip: {
        callbacks: {
          label(context) {
            return `Activos: ${Number(
              context.raw || 0
            ).toLocaleString()}`
          }
        }
      }
    },

    scales: {
      y: {
        beginAtZero: false,

        ticks: {
          callback(value) {
            return Number(
              value
            ).toLocaleString()
          }
        }
      }
    }
  }


  return (
    <div className="card border-0 shadow-sm rounded-4">

      <div className="card-header bg-white border-0 pt-4 px-4">

        <h5 className="mb-1">
          Evolución de EPIN activos
        </h5>

        <p className="text-muted small mb-0">
          Total de EPIN presentes en cada corte
        </p>

      </div>


      <div className="card-body">

        <div
          style={{
            height: '360px'
          }}
        >
          <Line
            data={chartData}
            options={options}
          />
        </div>

      </div>

    </div>
  )
}


export default TrendSeriesChart