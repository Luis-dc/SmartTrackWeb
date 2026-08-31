import { apiFetch } from '../utils/apiFetch'

async function parseJson(response, fallbackMessage) {
  const data = await response.json()

  if (!response.ok || !data.ok) {
    throw new Error(data.error || fallbackMessage)
  }

  return data
}

/**
 * Recibe y analiza archivos Excel BDO y/o 2CNV.
 *
 * No crea batch ni modifica la base de datos.
 */
export async function prepareImportFiles(formData) {
  const response = await apiFetch('/import/prepare', {
    method: 'POST',
    body: formData
  })

  return parseJson(
    response,
    'No se pudieron analizar los archivos'
  )
}

/**
 * Confirma una preparación analizada y limpiada.
 *
 * Todavía no inicia el pipeline de importación.
 */
export async function confirmImportPreparation(
  preparationId
) {
  const safePreparationId =
    encodeURIComponent(preparationId)

  const response = await apiFetch(
    `/import/preparations/${safePreparationId}/confirm`,
    {
      method: 'POST'
    }
  )

  return parseJson(
    response,
    'No se pudo confirmar la preparación'
  )
}

/**
 * Descarta una preparación temporal y elimina
 * los archivos generados.
 */
export async function discardImportPreparation(
  preparationId
) {
  const safePreparationId =
    encodeURIComponent(preparationId)

  const response = await apiFetch(
    `/import/preparations/${safePreparationId}`,
    {
      method: 'DELETE'
    }
  )

  return parseJson(
    response,
    'No se pudo descartar la preparación'
  )
}

/**
 * Inicia la importación utilizando una
 * preparación previamente confirmada.
 */
export async function startConfirmedPreparationImport(
  preparationId
) {
  const safePreparationId =
    encodeURIComponent(preparationId)

  const response = await apiFetch(
    `/import/preparations/${safePreparationId}/import`,
    {
      method: 'POST'
    }
  )

  return parseJson(
    response,
    'No se pudo iniciar la importación confirmada'
  )
}

/**
 * Inicia el pipeline actual de importación.
 */
export async function startImport(formData) {
  const response = await apiFetch('/import', {
    method: 'POST',
    body: formData
  })

  return parseJson(
    response,
    'No se pudo iniciar la importación'
  )
}

export async function getImportStatus(batchId) {
  const response = await apiFetch(
    `/import/status/${batchId}`,
    {
      method: 'GET'
    }
  )

  return parseJson(
    response,
    'No se pudo consultar el estado del batch'
  )
}

export async function getImportHistory(limit = 20) {
  const response = await apiFetch(
    `/import/history?limit=${limit}`,
    {
      method: 'GET'
    }
  )

  return parseJson(
    response,
    'No se pudo obtener el historial'
  )
}