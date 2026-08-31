import { useEffect, useState } from 'react'

import EpinSummaryCards from '../components/analytics/EpinSummaryCards'
import EpinEventTable from '../components/analytics/EpinEventTable'

import {
  downloadEpinEvents,
  getEpinAnalysisSummary,
  getEpinCuts,
  getEpinEvents
} from '../services/analyticsApi'


function formatCutDate(value) {
  if (!value) return 'N/D'

  const [year, month, day] =
    String(value).slice(0, 10).split('-')

  return `${day}/${month}/${year}`
}


function AnalisisEpinPage() {
  const [cuts, setCuts] = useState([])
  const [selectedBatchId, setSelectedBatchId] =
    useState('')

  const [summary, setSummary] =
    useState(null)

  const [activeEventType, setActiveEventType] =
    useState('BLOQUEADO')

  const [eventItems, setEventItems] =
    useState([])

  const [eventTotal, setEventTotal] =
    useState(0)

  const [loadingCuts, setLoadingCuts] =
    useState(false)

  const [loadingSummary, setLoadingSummary] =
    useState(false)

  const [loadingEvents, setLoadingEvents] =
    useState(false)

  const [downloading, setDownloading] =
    useState(false)

  const [error, setError] =
    useState('')


  // =========================================
  // CARGAR CORTES DISPONIBLES
  // =========================================

  useEffect(() => {
    async function loadCuts() {
      setLoadingCuts(true)
      setError('')

      try {
        const data = await getEpinCuts()
        const items = data.items || []

        setCuts(items)

        if (items.length > 0) {
          setSelectedBatchId(
            String(items[0].batchId)
          )
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoadingCuts(false)
      }
    }

    loadCuts()
  }, [])


  // =========================================
  // CARGAR RESUMEN DEL CORTE
  // =========================================

  useEffect(() => {
    if (!selectedBatchId) {
      return
    }

    async function loadSummary() {
      setLoadingSummary(true)
      setError('')

      try {
        const data =
          await getEpinAnalysisSummary(
            selectedBatchId
          )

        setSummary(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoadingSummary(false)
      }
    }

    loadSummary()
  }, [selectedBatchId])


  // =========================================
  // CARGAR MOVIMIENTOS DEL TAB
  // =========================================

  useEffect(() => {
    if (!selectedBatchId) {
      return
    }

    async function loadEvents() {
      setLoadingEvents(true)
      setError('')

      try {
        const data =
          await getEpinEvents(
            selectedBatchId,
            activeEventType
          )

        setEventItems(
          data.items || []
        )

        setEventTotal(
          Number(data.total || 0)
        )
      } catch (err) {
        setError(err.message)
        setEventItems([])
        setEventTotal(0)
      } finally {
        setLoadingEvents(false)
      }
    }

    loadEvents()
  }, [
    selectedBatchId,
    activeEventType
  ])


  // =========================================
  // DESCARGAR EXCEL
  // =========================================

  async function handleDownload() {
    if (!selectedBatchId) {
      return
    }

    setDownloading(true)
    setError('')

    try {
      await downloadEpinEvents(
        selectedBatchId,
        activeEventType
      )
    } catch (err) {
      setError(err.message)
    } finally {
      setDownloading(false)
    }
  }


  return (
    <div className="container py-4">

      {/* ENCABEZADO */}

      <div className="mb-4">
        <h2 className="mb-1">
          Análisis EPIN
        </h2>

        <p className="text-muted mb-0">
          Consulta histórica de movimientos EPIN por corte
        </p>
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


      {/* SELECTOR DE CORTE */}

      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body">
          <div className="row align-items-end g-3">

            <div className="col-12 col-md-5 col-lg-4">
              <label
                htmlFor="epin-cut-select"
                className="form-label fw-semibold"
              >
                Corte analizado
              </label>

              <select
                id="epin-cut-select"
                className="form-select"
                value={selectedBatchId}
                onChange={(event) =>
                  setSelectedBatchId(
                    event.target.value
                  )
                }
                disabled={
                  loadingCuts ||
                  cuts.length === 0
                }
              >

                {loadingCuts && (
                  <option value="">
                    Cargando cortes...
                  </option>
                )}

                {!loadingCuts &&
                  cuts.length === 0 && (
                    <option value="">
                      No hay cortes disponibles
                    </option>
                  )}

                {cuts.map((cut) => (
                  <option
                    key={cut.batchId}
                    value={cut.batchId}
                  >
                    {formatCutDate(
                      cut.asOfDate
                    )}
                  </option>
                ))}
              </select>
            </div>


            {summary && (
              <div className="col-12 col-md-auto">
                <div className="text-muted small">
                  Comparado contra:{' '}

                  {summary.previousBatchId
                    ? 'corte anterior'
                    : 'Corte base'}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>


      {/* TARJETAS */}

      {loadingSummary ? (
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body">
            <p className="mb-0">
              Cargando análisis EPIN...
            </p>
          </div>
        </div>
      ) : (
        <EpinSummaryCards
          summary={summary}
        />
      )}


      {/* MOVIMIENTOS */}

      <div className="card border-0 shadow-sm rounded-4 mt-4">

        <div className="card-header bg-white border-0 pt-4 px-4">

          <div className="d-flex flex-column flex-lg-row justify-content-between gap-3">

            <div>
              <h5 className="mb-1">
                Movimientos del corte
              </h5>

              <p className="text-muted small mb-0">
                Vista previa de hasta 20 registros
              </p>
            </div>


            <button
              type="button"
              className="btn btn-outline-primary align-self-lg-start"
              onClick={handleDownload}
              disabled={
                downloading ||
                loadingEvents ||
                eventTotal === 0
              }
            >
              {downloading
                ? 'Descargando...'
                : 'Descargar Excel'}
            </button>

          </div>


          {/* TABS */}

          <div className="nav nav-tabs mt-4">

            <button
              type="button"
              className={`nav-link ${
                activeEventType === 'BLOQUEADO'
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                setActiveEventType(
                  'BLOQUEADO'
                )
              }
            >
              Bloqueados
            </button>


            <button
              type="button"
              className={`nav-link ${
                activeEventType === 'REACTIVADO'
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                setActiveEventType(
                  'REACTIVADO'
                )
              }
            >
              Reactivados
            </button>


            <button
              type="button"
              className={`nav-link ${
                activeEventType === 'NUEVO'
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                setActiveEventType(
                  'NUEVO'
                )
              }
            >
              Nuevos
            </button>

          </div>

        </div>


        {/* TABLA */}

        <div className="card-body pt-3">

          <div className="d-flex flex-column flex-sm-row justify-content-between gap-2 mb-3">

            <div className="text-muted small">
              Total encontrado:{' '}
              <strong>
                {eventTotal.toLocaleString()}
              </strong>
            </div>


            {eventTotal > 20 && (
              <div className="text-muted small">
                Mostrando los primeros 20
              </div>
            )}

          </div>


          <EpinEventTable
            items={eventItems}
            loading={loadingEvents}
          />

        </div>

      </div>

    </div>
  )
}

export default AnalisisEpinPage