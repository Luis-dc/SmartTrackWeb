import { apiFetch } from '../utils/apiFetch'


async function parseJson(
  response,
  fallbackMessage = 'No se pudo obtener la información de predicción'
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
// RESUMEN DE PREDICCIÓN
// =========================================

export async function getPredictionSummary() {
  const response = await apiFetch(
    '/api/prediction/summary',
    {
      method: 'GET'
    }
  )

  return parseJson(response)
}


// =========================================
// TOP EPIN CON MAYOR RIESGO
// =========================================

export async function getPredictionTop(
  limit = 20
) {
  const response = await apiFetch(
    `/api/prediction/top?limit=${encodeURIComponent(limit)}`,
    {
      method: 'GET'
    }
  )

  return parseJson(response)
}


// =========================================
// DESCARGA POR NIVEL DE RIESGO
// =========================================

export async function downloadPredictions(
  riskLevel
) {
  const risk =
    String(riskLevel || '')
      .trim()
      .toUpperCase()

  const response = await apiFetch(
    `/api/prediction/export?risk=${encodeURIComponent(risk)}`,
    {
      method: 'GET'
    }
  )

  if (!response.ok) {
    let message =
      'No se pudo descargar el archivo de predicciones'

    try {
      const data = await response.json()

      message =
        data.error || message
    } catch {
      // La respuesta puede no ser JSON
    }

    throw new Error(message)
  }

  const blob =
    await response.blob()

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
    `predicciones_${risk.toLowerCase()}.xlsx`

  const link =
    document.createElement('a')

  link.href = url
  link.download = fileName

  document.body.appendChild(link)

  link.click()
  link.remove()

  window.URL.revokeObjectURL(url)
}