import { useEffect, useMemo, useState } from 'react'
import { Download } from 'lucide-react'

import {
  getPredictionSummary,
  getPredictionTop,
  downloadPredictions
} from '../services/predictionApi'

import '../styles/prediccion.css'


function formatNumber(value) {
  return Number(value || 0).toLocaleString('en-US')
}


function PrediccionPage() {
  const [summaryData, setSummaryData] = useState(null)
  const [topItems, setTopItems] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [downloadingRisk, setDownloadingRisk] =
    useState(null)


  useEffect(() => {
    loadPredictionData()
  }, [])


  async function loadPredictionData() {
    try {
      setLoading(true)
      setError('')

      const [
        summaryResponse,
        topResponse
      ] = await Promise.all([
        getPredictionSummary(),
        getPredictionTop(20)
      ])

      setSummaryData(summaryResponse)
      setTopItems(
        topResponse.items || []
      )
    } catch (err) {
      setError(
        err.message ||
        'No se pudo cargar la información de predicción'
      )
    } finally {
      setLoading(false)
    }
  }


  async function handleDownload(risk) {
    try {
      setDownloadingRisk(risk)

      await downloadPredictions(risk)
    } catch (err) {
      window.alert(
        err.message ||
        'No se pudo descargar el archivo'
      )
    } finally {
      setDownloadingRisk(null)
    }
  }


  const summary =
    summaryData?.summary || {
      total: 0,
      verde: 0,
      amarillo: 0,
      rojo: 0,
      highRiskPercentage: 0
    }


  const run =
    summaryData?.run || null


  const riskPercentages =
    useMemo(() => {
      const total =
        Number(summary.total || 0)

      if (!total) {
        return {
          verde: 0,
          amarillo: 0,
          rojo: 0
        }
      }

      return {
        verde:
          Number(summary.verde || 0) /
          total *
          100,

        amarillo:
          Number(summary.amarillo || 0) /
          total *
          100,

        rojo:
          Number(summary.rojo || 0) /
          total *
          100
      }
    }, [summary])


  const donutStyle =
    useMemo(() => {
      const greenEnd =
        riskPercentages.verde

      const yellowEnd =
        greenEnd +
        riskPercentages.amarillo

      return {
        background: `
          conic-gradient(
            #22c55e 0% ${greenEnd}%,
            #f59e0b ${greenEnd}% ${yellowEnd}%,
            #ef4444 ${yellowEnd}% 100%
          )
        `
      }
    }, [riskPercentages])


  if (loading) {
    return (
      <div className="prediction-state">
        <div className="prediction-spinner" />

        <p>
          Cargando predicciones...
        </p>
      </div>
    )
  }


  if (error) {
    return (
      <div className="prediction-error">
        <strong>
          No se pudo cargar el módulo de predicción
        </strong>

        <p>{error}</p>

        <button
          type="button"
          onClick={loadPredictionData}
        >
          Reintentar
        </button>
      </div>
    )
  }


  if (!summaryData?.available) {
    return (
      <div className="prediction-empty">
        <h2>
          Predicción no disponible
        </h2>

        <p>
          Actualmente no existe una ejecución oficial
          de predicción completada.
        </p>
      </div>
    )
  }


  return (
    <div className="prediction-page">

      {/* =========================================
          ENCABEZADO
      ========================================= */}

      <div className="prediction-header">
        <div>
          <h1>
            Predicción de riesgo EPIN
          </h1>

          <p>
            Modelo oficial
            {run?.algorithm
              ? ` · ${run.algorithm}`
              : ''}

            {run?.batch_id
              ? ` · Batch ${run.batch_id}`
              : ''}
          </p>
        </div>

        {run?.version_name && (
          <div className="prediction-model-badge">
            Modelo: {run.version_name}
          </div>
        )}
      </div>


      {/* =========================================
          TARJETAS
      ========================================= */}

      <section className="prediction-cards">

        <div className="prediction-card prediction-card-total">
          <span>
            Total evaluado
          </span>

          <strong>
            {formatNumber(summary.total)}
          </strong>
        </div>


        <div className="prediction-card prediction-card-green">
          <span>
            Riesgo verde
          </span>

          <strong>
            {formatNumber(summary.verde)}
          </strong>
        </div>


        <div className="prediction-card prediction-card-yellow">
          <span>
            Riesgo amarillo
          </span>

          <strong>
            {formatNumber(summary.amarillo)}
          </strong>
        </div>


        <div className="prediction-card prediction-card-red">
          <span>
            Riesgo rojo
          </span>

          <strong>
            {formatNumber(summary.rojo)}
          </strong>
        </div>


        <div className="prediction-card prediction-card-percentage">
          <span>
            % alto riesgo
          </span>

          <strong>
            {Number(
              summary.highRiskPercentage || 0
            ).toFixed(2)}%
          </strong>
        </div>

      </section>


      {/* =========================================
          GRÁFICO + DESCARGAS
      ========================================= */}

      <section className="prediction-main-grid">

        <div className="prediction-panel">

          <h2>
            Distribución por nivel de riesgo
          </h2>

          <div className="prediction-chart-content">

            <div
              className="prediction-donut"
              style={donutStyle}
            >
              <div className="prediction-donut-hole" />
            </div>


            <div className="prediction-legend">

              <div className="prediction-legend-item">
                <span className="risk-dot risk-dot-green" />

                <span>
                  Verde ·{' '}
                  <strong>
                    {formatNumber(summary.verde)}
                  </strong>
                </span>
              </div>


              <div className="prediction-legend-item">
                <span className="risk-dot risk-dot-yellow" />

                <span>
                  Amarillo ·{' '}
                  <strong>
                    {formatNumber(summary.amarillo)}
                  </strong>
                </span>
              </div>


              <div className="prediction-legend-item">
                <span className="risk-dot risk-dot-red" />

                <span>
                  Rojo ·{' '}
                  <strong>
                    {formatNumber(summary.rojo)}
                  </strong>
                </span>
              </div>

            </div>

          </div>
        </div>


        <div className="prediction-panel">

          <h2>
            Descargar predicciones
          </h2>


          <div className="prediction-download-list">

            <DownloadRiskCard
              risk="ROJO"
              title="Riesgo rojo"
              description="EPIN con mayor prioridad de atención"
              className="download-red"
              downloading={
                downloadingRisk === 'ROJO'
              }
              onDownload={handleDownload}
            />


            <DownloadRiskCard
              risk="AMARILLO"
              title="Riesgo amarillo"
              description="EPIN con riesgo intermedio"
              className="download-yellow"
              downloading={
                downloadingRisk === 'AMARILLO'
              }
              onDownload={handleDownload}
            />


            <DownloadRiskCard
              risk="VERDE"
              title="Riesgo verde"
              description="EPIN con riesgo bajo"
              className="download-green"
              downloading={
                downloadingRisk === 'VERDE'
              }
              onDownload={handleDownload}
            />

          </div>

        </div>

      </section>


      {/* =========================================
          TOP 20
      ========================================= */}

      <section className="prediction-table-panel">

        <div className="prediction-table-header">
          <div>
            <h2>
              Top 20 EPIN con mayor riesgo
            </h2>

            <p>
              Ordenado por probabilidad descendente
            </p>
          </div>
        </div>


        <div className="prediction-table-wrapper">

          <table className="prediction-table">

            <thead>
              <tr>
                <th>EPIN</th>
                <th>ID DMS</th>
                <th>Probabilidad</th>
                <th>Riesgo</th>
                <th>PDV</th>
                <th>Departamento</th>
                <th>Municipio</th>
                <th>Distribuidor</th>
              </tr>
            </thead>


            <tbody>

              {topItems.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="prediction-table-empty"
                  >
                    No hay predicciones disponibles.
                  </td>
                </tr>
              ) : (
                topItems.map((item) => (
                  <tr key={item.predictionId}>

                    <td>
                      {item.epin || 'N/D'}
                    </td>

                    <td>
                      {item.idDms || 'N/D'}
                    </td>

                    <td className="prediction-score">
                      {Number(
                        item.riskPercentage || 0
                      ).toFixed(2)}%
                    </td>

                    <td>
                      <span
                        className={`prediction-risk-badge risk-${String(
                          item.riskLevel || ''
                        ).toLowerCase()}`}
                      >
                        {item.riskLevel || 'N/D'}
                      </span>
                    </td>

                    <td>
                      {item.nombrePdv || 'N/D'}
                    </td>

                    <td>
                      {item.departamento || 'N/D'}
                    </td>

                    <td>
                      {item.municipio || 'N/D'}
                    </td>

                    <td>
                      {item.distribuidor || 'N/D'}
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  )
}


function DownloadRiskCard({
  risk,
  title,
  description,
  className,
  downloading,
  onDownload
}) {
  return (
    <div className="prediction-download-card">

      <div>
        <strong>
          {title}
        </strong>

        <span>
          {description}
        </span>
      </div>

      <button
        type="button"
        className={`prediction-download-btn ${className}`}
        onClick={() => onDownload(risk)}
        disabled={downloading}
      >
        <Download size={17} />

        {downloading
          ? 'Descargando...'
          : 'Descargar Excel'}
      </button>

    </div>
  )
}


export default PrediccionPage