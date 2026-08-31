import { useEffect, useState } from 'react'

import TrendSeriesChart from '../components/analytics/TrendSeriesChart'
import TrendMovementsChart from '../components/analytics/TrendMovementsChart'

import {
  getEpinTrends
} from '../services/analyticsApi'


function TendenciasPage() {
  const [series, setSeries] =
    useState([])

  const [period, setPeriod] =
    useState('12')

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')


  useEffect(() => {
    async function loadTrends() {
      setLoading(true)
      setError('')

      try {
        const data =
          await getEpinTrends(period)

        setSeries(
          data.items || []
        )
      } catch (err) {
        setError(err.message)
        setSeries([])
      } finally {
        setLoading(false)
      }
    }

    loadTrends()
  }, [period])


  return (
    <div className="container py-4">

      {/* ENCABEZADO */}

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">

        <div>
          <h2 className="mb-1">
            Tendencias
          </h2>

          <p className="text-muted mb-0">
            Evolución histórica de los movimientos EPIN
          </p>
        </div>


        {/* FILTRO DE PERÍODO */}

        <div>
          <div className="text-muted small mb-2">
            Período
          </div>

          <div
            className="btn-group"
            role="group"
            aria-label="Período de tendencias"
          >

            <button
              type="button"
              className={`btn ${
                period === '6'
                  ? 'btn-primary'
                  : 'btn-outline-primary'
              }`}
              onClick={() =>
                setPeriod('6')
              }
              disabled={loading}
            >
              Últimos 6 cortes
            </button>


            <button
              type="button"
              className={`btn ${
                period === '12'
                  ? 'btn-primary'
                  : 'btn-outline-primary'
              }`}
              onClick={() =>
                setPeriod('12')
              }
              disabled={loading}
            >
              Últimos 12 cortes
            </button>


            <button
              type="button"
              className={`btn ${
                period === 'all'
                  ? 'btn-primary'
                  : 'btn-outline-primary'
              }`}
              onClick={() =>
                setPeriod('all')
              }
              disabled={loading}
            >
              Todos
            </button>

          </div>
        </div>

      </div>


      {/* ERROR */}

      {error && (
        <div
          className="alert alert-danger"
          role="alert"
        >
          {error}
        </div>
      )}


      {/* EVOLUCIÓN ACTIVOS */}

      <TrendSeriesChart
        items={series}
        loading={loading}
      />


      {/* MOVIMIENTOS */}

      <div className="mt-4">
        <TrendMovementsChart
          items={series}
          loading={loading}
        />
      </div>

    </div>
  )
}


export default TendenciasPage