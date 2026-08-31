function SummaryCard({
  title,
  value,
  subtitle
}) {
  return (
    <div className="col-12 col-sm-6 col-xl-3">
      <div className="card border-0 shadow-sm rounded-4 h-100">
        <div className="card-body">
          <div className="text-muted small mb-2">
            {title}
          </div>

          <div className="display-6 fw-semibold mb-1">
            {Number(value || 0).toLocaleString()}
          </div>

          <div className="text-muted small">
            {subtitle}
          </div>
        </div>
      </div>
    </div>
  )
}


function EpinSummaryCards({ summary }) {
  if (!summary) return null

  return (
    <div className="row g-3">
      <SummaryCard
        title="Activos"
        value={summary.activos}
        subtitle="Presentes en el corte analizado"
      />

      <SummaryCard
        title="Bloqueados"
        value={summary.bloqueados}
        subtitle="Detectados en este corte"
      />

      <SummaryCard
        title="Reactivados"
        value={summary.reactivados}
        subtitle="Regresaron en este corte"
      />

      <SummaryCard
        title="Nuevos"
        value={summary.nuevos}
        subtitle="Primera aparición histórica"
      />
    </div>
  )
}

export default EpinSummaryCards