function ImportPreparationForm({
    bdoFile,
    cnvFile,
    preparing,
    onBdoChange,
    onCnvChange,
    onSubmit,
    onReset
  }) {
    return (
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body">
          <div className="mb-4">
            <h5 className="mb-1">
              Preparar archivos Excel
            </h5>
  
            <div className="text-muted small">
              Carga archivos BDO y/o 2CNV en formato .xlsx
              para validar su plantilla y revisar una vista previa.
            </div>
          </div>
  
          <form onSubmit={onSubmit}>
            <div className="row g-4">
              <div className="col-12 col-xxl-6">
                <label
                  htmlFor="preparation-bdo-file"
                  className="form-label fw-semibold"
                >
                  Archivo BDO (.xlsx)
                </label>
  
                <input
                  id="preparation-bdo-file"
                  type="file"
                  accept=".xlsx"
                  className="form-control"
                  onChange={(event) =>
                    onBdoChange(
                      event.target.files?.[0] || null
                    )
                  }
                  disabled={preparing}
                />
  
                <div className="form-text">
                  Opcional. Debe contener una sola hoja y
                  los encabezados en la primera fila.
                </div>
  
                {bdoFile && (
                  <div className="small mt-2">
                    <strong>Seleccionado:</strong>{" "}
                    {bdoFile.name}
                  </div>
                )}
              </div>
  
              <div className="col-12 col-xxl-6">
                <label
                  htmlFor="preparation-cnv-file"
                  className="form-label fw-semibold"
                >
                  Archivo 2CNV (.xlsx)
                </label>
  
                <input
                  id="preparation-cnv-file"
                  type="file"
                  accept=".xlsx"
                  className="form-control"
                  onChange={(event) =>
                    onCnvChange(
                      event.target.files?.[0] || null
                    )
                  }
                  disabled={preparing}
                />
  
                <div className="form-text">
                  Opcional. Debe contener una sola hoja y
                  los encabezados en la primera fila.
                </div>
  
                {cnvFile && (
                  <div className="small mt-2">
                    <strong>Seleccionado:</strong>{" "}
                    {cnvFile.name}
                  </div>
                )}
              </div>
            </div>
  
            <div className="mt-4 d-flex flex-wrap gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={preparing}
              >
                {preparing
                  ? "Analizando archivos..."
                  : "Analizar archivos"}
              </button>
  
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onReset}
                disabled={preparing}
              >
                Limpiar
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }
  
  export default ImportPreparationForm