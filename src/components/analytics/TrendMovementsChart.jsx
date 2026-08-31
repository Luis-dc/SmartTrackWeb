import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
  } from 'chart.js'
  
  import { Bar } from 'react-chartjs-2'
  
  
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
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
  
  
  function TrendMovementsChart({
    items = [],
    loading = false
  }) {
    if (loading) {
      return (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body">
            Cargando movimientos...
          </div>
        </div>
      )
    }
  
  
    if (!items.length) {
      return (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body">
            No hay movimientos disponibles.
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
            label: 'Bloqueados',
      
            data:
              items.map(
                (item) =>
                  Number(
                    item.bloqueados || 0
                  )
              ),
      
            backgroundColor:
              'rgba(220, 53, 69, 0.75)',
      
            borderColor:
              'rgb(220, 53, 69)',
      
            borderWidth: 1,
      
            borderRadius: 5
          },
      
          {
            label: 'Reactivados',
      
            data:
              items.map(
                (item) =>
                  Number(
                    item.reactivados || 0
                  )
              ),
      
            backgroundColor:
              'rgba(25, 135, 84, 0.75)',
      
            borderColor:
              'rgb(25, 135, 84)',
      
            borderWidth: 1,
      
            borderRadius: 5
          },
      
          {
            label: 'Nuevos',
      
            data:
              items.map(
                (item) =>
                  Number(
                    item.nuevos || 0
                  )
              ),
      
            backgroundColor:
              'rgba(13, 110, 253, 0.75)',
      
            borderColor:
              'rgb(13, 110, 253)',
      
            borderWidth: 1,
      
            borderRadius: 5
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
              return `${context.dataset.label}: ${Number(
                context.raw || 0
              ).toLocaleString()}`
            }
          }
        }
      },
  
      scales: {
        y: {
          beginAtZero: true,
  
          ticks: {
            precision: 0,
  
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
            Movimientos EPIN por corte
          </h5>
  
          <p className="text-muted small mb-0">
            Bloqueados, reactivados y nuevos detectados en cada corte
          </p>
  
        </div>
  
  
        <div className="card-body">
  
          <div
            style={{
              height: '360px'
            }}
          >
            <Bar
              data={chartData}
              options={options}
            />
          </div>
  
        </div>
  
      </div>
    )
  }
  
  
  export default TrendMovementsChart