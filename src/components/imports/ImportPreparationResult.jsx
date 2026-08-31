function formatFileSize(bytes) {
    if (!Number.isFinite(bytes)) {
      return 'N/D'
    }
  
    const megabytes = bytes / (1024 * 1024)
    return `${megabytes.toFixed(2)} MB`
  }

  function formatDateTime(value) {
    if (!value) {
      return 'N/D'
    }
  
    const date = new Date(value)
  
    if (Number.isNaN(date.getTime())) {
      return value
    }
  
    return date.toLocaleString('es-GT')
  }
  
  function FileAnalysis({
    label,
    file,
    analysis,
    cleanedFile
  }) {
    if (!file || !analysis) {
      return null
    }
  
    const previewRows = analysis.previewRows || []
    const headerRow = previewRows[0]
    const dataRows = previewRows.slice(1)
  
    return (
      <div className="card border-0 bg-light rounded-3 mb-4">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between gap-3 mb-3">
            <div>
              <h6 className="mb-1">{label}</h6>
  
              <div className="text-muted small">
                {file.originalName}
              </div>
            </div>
  
            <span className="badge text-bg-success align-self-start">
              Plantilla válida
            </span>
          </div>
  
          <div className="row g-3 mb-4">
            <div className="col-6 col-md-3">
              <div className="small text-muted">Hoja</div>
              <div className="fw-semibold">
                {analysis.selectedSheet || 'N/D'}
              </div>
            </div>
  
            <div className="col-6 col-md-3">
              <div className="small text-muted">Filas</div>
              <div className="fw-semibold">
                {analysis.sheets?.[0]?.rowCount ?? 0}
              </div>
            </div>
  
            <div className="col-6 col-md-3">
              <div className="small text-muted">Columnas</div>
              <div className="fw-semibold">
                {analysis.sheets?.[0]?.maxColumnCount ?? 0}
              </div>
            </div>
  
            <div className="col-6 col-md-3">
              <div className="small text-muted">Tamaño</div>
              <div className="fw-semibold">
                {formatFileSize(file.sizeBytes)}
              </div>
            </div>
          </div>
  
          <div className="d-flex flex-wrap gap-3 mb-3">
            <div>
              <strong>Encabezados:</strong>{' '}
              {analysis.matchedHeaders} de{' '}
              {analysis.expectedHeaders}
            </div>
  
            <div>
              <strong>Fila de encabezados:</strong>{' '}
              {analysis.headerRow}
            </div>
          </div>

          {cleanedFile && (
              <div className="border rounded-3 bg-white p-3 mb-4">
                <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
                  <div>
                    <div className="fw-semibold">
                      Archivo limpio generado
                    </div>

                    <div className="text-muted small">
                      {cleanedFile.storedName}
                    </div>
                  </div>

                  <span className="badge text-bg-primary align-self-start">
                    {formatFileSize(cleanedFile.sizeBytes)}
                  </span>
                </div>

                <div className="row g-3">
                  <div className="col-6 col-md-3">
                    <div className="small text-muted">
                      Filas leídas
                    </div>

                    <div className="fw-semibold">
                      {cleanedFile.statistics?.inputRows ?? 0}
                    </div>
                  </div>

                  <div className="col-6 col-md-3">
                    <div className="small text-muted">
                      Filas generadas
                    </div>

                    <div className="fw-semibold">
                      {cleanedFile.statistics?.outputRows ?? 0}
                    </div>
                  </div>

                  <div className="col-6 col-md-3">
                    <div className="small text-muted">
                      Filas excluidas
                    </div>

                    <div className="fw-semibold">
                      {cleanedFile.statistics?.excludedRows ?? 0}
                    </div>
                  </div>

                  <div className="col-6 col-md-3">
                    <div className="small text-muted">
                      Filas vacías
                    </div>

                    <div className="fw-semibold">
                      {cleanedFile.statistics?.emptyRowsRemoved ?? 0}
                    </div>
                  </div>

                  {cleanedFile.statistics?.rowsWithoutEpin !== undefined && (
                    <div className="col-6 col-md-3">
                      <div className="small text-muted">
                        Filas sin EPIN
                      </div>

                      <div className="fw-semibold">
                        {cleanedFile.statistics.rowsWithoutEpin}
                      </div>
                    </div>
                  )}

                  {cleanedFile.statistics?.invalidEpinRows !== undefined && (
                    <div className="col-6 col-md-3">
                      <div className="small text-muted">
                        EPIN inválidos
                      </div>

                      <div className="fw-semibold">
                        {cleanedFile.statistics.invalidEpinRows}
                      </div>
                    </div>
                  )}

                  {cleanedFile.statistics?.invalidBalanceRows !== undefined && (
                    <div className="col-6 col-md-3">
                      <div className="small text-muted">
                        Saldos inválidos
                      </div>

                      <div className="fw-semibold">
                        {cleanedFile.statistics.invalidBalanceRows}
                      </div>
                    </div>
                  )}

                  {cleanedFile.statistics?.invalidXCoordinates !== undefined && (
                    <div className="col-6 col-md-3">
                      <div className="small text-muted">
                        Coordenadas X inválidas
                      </div>

                      <div className="fw-semibold">
                        {cleanedFile.statistics.invalidXCoordinates}
                      </div>
                    </div>
                  )}

                  {cleanedFile.statistics?.invalidYCoordinates !== undefined && (
                    <div className="col-6 col-md-3">
                      <div className="small text-muted">
                        Coordenadas Y inválidas
                      </div>

                      <div className="fw-semibold">
                        {cleanedFile.statistics.invalidYCoordinates}
                      </div>
                    </div>
                  )}
                </div>
              </div>
          )}
          <h6 className="mb-3">
            Vista previa de las primeras filas
          </h6>
  
          <div className="table-responsive">
            <table className="table table-sm table-bordered align-middle mb-0 text-nowrap">
              {headerRow && (
                <thead className="table-light">
                  <tr>
                    <th>#</th>
  
                    {headerRow.values.map((value, index) => (
                      <th key={index}>
                        {String(value ?? '')}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
  
              <tbody>
                {dataRows.map((row) => (
                  <tr key={row.rowNumber}>
                    <td className="text-muted">
                      {row.rowNumber}
                    </td>
  
                    {row.values.map((value, index) => (
                      <td key={index}>
                        {String(value ?? '')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )
  }
  
  function ImportPreparationResult({
    result,
    confirmation,
    confirming,
    discarding,
    importing,
    importStatus,
    onConfirm,
    onDiscard,
    onImport
  }) {
    if (!result) {
      return null
    }

    const isConfirmed =
    confirmation?.status === 'CONFIRMED'

    const isImporting =
      importing ||
      importStatus === 'processing'

    const importCompleted =
      importStatus === 'done'

    const importFailed =
      importStatus === 'failed'
    
    const cnvSafety = result.cnvSafety || null

    const hasCnvWarning =
      cnvSafety?.warning === true
  
    return (
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body">
          <div className="mb-4">
            <h5 className="mb-1">
              Resultado del análisis
            </h5>
  
            <div className="text-muted small">
              {importCompleted
                ? 'La importación finalizó correctamente.'
                : isImporting
                  ? 'La importación se encuentra en proceso.'
                  : importFailed
                    ? 'La importación falló. La preparación puede revisarse o reintentarse.'
                    : isConfirmed
                      ? 'Los archivos están confirmados y listos para importarse.'
                      : 'Los archivos cumplen la plantilla requerida. Todavía no se ha creado ningún batch.'}
            </div>
          </div>
  
          <FileAnalysis
            label="Archivo BDO"
            file={result.files?.bdo}
            analysis={result.analysis?.bdo}
            cleanedFile={result.cleanedFiles?.bdo}
          />

          <FileAnalysis
            label="Archivo 2CNV"
            file={result.files?.cnv}
            analysis={result.analysis?.cnv}
            cleanedFile={result.cleanedFiles?.cnv}
          />

          {hasCnvWarning && (
            <div className="alert alert-warning mb-4" role="alert">
              <div className="fw-semibold mb-2">
                ⚠ Posible archivo 2CNV incompleto
              </div>

              <div className="small">
                El archivo analizado contiene{' '}
                <strong>
                  {Number(
                    cnvSafety.currentTotalEpins || 0
                  ).toLocaleString('es-GT')}
                </strong>{' '}
                EPIN únicos.
              </div>

              <div className="small">
                El último corte válido, Batch{' '}
                <strong>
                  {cnvSafety.previousCut?.batchId}
                </strong>
                , contiene{' '}
                <strong>
                  {Number(
                    cnvSafety.previousCut?.totalEpins || 0
                  ).toLocaleString('es-GT')}
                </strong>{' '}
                EPIN.
              </div>

              <div className="small mt-2">
                Disminución detectada:{' '}
                <strong>
                  {Number(
                    cnvSafety.dropCount || 0
                  ).toLocaleString('es-GT')}
                </strong>{' '}
                EPIN ({cnvSafety.dropPct}%).
              </div>

              <div className="small">
                El umbral de seguridad configurado es{' '}
                <strong>
                  {cnvSafety.thresholdPct}%
                </strong>.
              </div>

              <div className="small mt-2">
                Revisa el archivo antes de continuar.
                Puedes confirmar la preparación si verificaste
                que el archivo es correcto.
              </div>
            </div>
          )}

          <div className="border rounded-3 p-3">
            <div className="d-flex flex-wrap justify-content-between gap-3 mb-3">
              <div>
                <h6 className="mb-1">
                  Revisión de la preparación
                </h6>

                <div className="text-muted small">
                  Confirma los archivos limpios antes de continuar.
                  Esta acción todavía no crea ningún batch.
                </div>
              </div>

              <span
                className={
                  isConfirmed
                    ? 'badge text-bg-success align-self-start'
                    : 'badge text-bg-warning align-self-start'
                }
              >
                {isConfirmed
                  ? 'Preparación confirmada'
                  : 'Pendiente de confirmación'}
              </span>
            </div>

            {isConfirmed && (
              <div className="alert alert-success mb-3">
                <div className="fw-semibold">
                  Preparación aprobada
                </div>

                <div className="small mt-1">
                  <strong>Confirmada por:</strong>{' '}
                  {confirmation.confirmedBy?.name ||
                    confirmation.confirmedBy?.email ||
                    'Administrador'}
                </div>

                <div className="small">
                  <strong>Fecha:</strong>{' '}
                  {formatDateTime(
                    confirmation.confirmedAt
                  )}
                </div>
              </div>
            )}
            {isImporting && (
              <div className="alert alert-primary mb-3">
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="spinner-border spinner-border-sm"
                    aria-hidden="true"
                  />

                  <span>
                    La importación está siendo procesada.
                  </span>
                </div>
              </div>
            )}

            {importCompleted && (
              <div className="alert alert-success mb-3">
                <div className="fw-semibold">
                  Importación completada
                </div>

                <div className="small mt-1">
                  Los archivos temporales de esta preparación
                  fueron eliminados correctamente.
                </div>
              </div>
            )}

            {importFailed && (
              <div className="alert alert-danger mb-3">
                <div className="fw-semibold">
                  La importación no finalizó correctamente
                </div>

                <div className="small mt-1">
                  Puedes revisar el error del batch y volver
                  a intentar la importación.
                </div>
              </div>
            )}

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-success"
                onClick={onConfirm}
                disabled={
                  isConfirmed ||
                  confirming ||
                  discarding
                }
              >
                {confirming && (
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  />
                )}

              {isConfirmed
                ? 'Preparación confirmada'
                : confirming
                  ? 'Confirmando...'
                  : hasCnvWarning
                    ? 'Confirmar de todos modos'
                    : 'Confirmar preparación'}
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={onImport}
                disabled={
                  !isConfirmed ||
                  confirming ||
                  discarding ||
                  isImporting ||
                  importCompleted
                }
              >
                {isImporting && (
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  />
                )}

                {importCompleted
                  ? 'Importación completada'
                  : isImporting
                    ? 'Iniciando importación...'
                    : importFailed
                      ? 'Reintentar importación'
                      : 'Iniciar importación'}
              </button>

              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={onDiscard}
                disabled={
                  confirming ||
                  discarding
                }
              >
                {discarding && (
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  />
                )}

                {discarding
                  ? 'Descartando...'
                  : 'Descartar preparación'}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  export default ImportPreparationResult