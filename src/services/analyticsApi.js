import { apiFetch } from '../utils/apiFetch'


async function parseJson(
  response,
  fallbackMessage = 'No se pudo obtener la información analítica'
) {
  const data = await response.json()

  if (!response.ok || !data.ok) {
    throw new Error(
      data.error || fallbackMessage
    )
  }

  return data
}


// =========================================
// ANÁLISIS EPIN
// =========================================

export async function getEpinCuts() {
  const response = await apiFetch(
    '/api/analytics/epin/cuts',
    {
      method: 'GET'
    }
  )

  return parseJson(response)
}


export async function getEpinAnalysisSummary(
  batchId
) {
  const response = await apiFetch(
    `/api/analytics/epin/summary?batchId=${encodeURIComponent(batchId)}`,
    {
      method: 'GET'
    }
  )

  return parseJson(response)
}


export async function getEpinEvents(
  batchId,
  eventType
) {
  const response = await apiFetch(
    `/api/analytics/epin/events?batchId=${encodeURIComponent(batchId)}&type=${encodeURIComponent(eventType)}`,
    {
      method: 'GET'
    }
  )

  return parseJson(response)
}


export async function downloadEpinEvents(
  batchId,
  eventType
) {
  const response = await apiFetch(
    `/api/analytics/epin/events/export?batchId=${encodeURIComponent(batchId)}&type=${encodeURIComponent(eventType)}`,
    {
      method: 'GET'
    }
  )

  if (!response.ok) {
    let message =
      'No se pudo descargar el archivo EPIN'

    try {
      const data = await response.json()
      message = data.error || message
    } catch {
      // noop
    }

    throw new Error(message)
  }

  const blob = await response.blob()

  const url =
    window.URL.createObjectURL(blob)

  const contentDisposition =
    response.headers.get(
      'Content-Disposition'
    ) || ''

  const match =
    contentDisposition.match(
      /filename="(.+)"/
    )

  const fileName =
    match?.[1] ||
    `${String(eventType).toLowerCase()}_epin.xlsx`

  const link =
    document.createElement('a')

  link.href = url
  link.download = fileName

  document.body.appendChild(link)

  link.click()
  link.remove()

  window.URL.revokeObjectURL(url)
}


// =========================================
// TENDENCIAS EPIN
// =========================================

export async function getEpinTrends(
  period = '12'
) {
  const response = await apiFetch(
    `/api/analytics/epin/trends?period=${encodeURIComponent(period)}`,
    {
      method: 'GET'
    }
  )

  return parseJson(response)
}