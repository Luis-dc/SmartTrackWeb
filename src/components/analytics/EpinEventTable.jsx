function EpinEventTable({
    items,
    loading
  }) {
    if (loading) {
      return (
        <div className="py-4 text-center text-muted">
          Cargando movimientos EPIN...
        </div>
      )
    }
  
    if (!items?.length) {
      return (
        <div className="py-4 text-center text-muted">
          No hay registros para este corte.
        </div>
      )
    }
  
    return (
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0 text-nowrap">
          <thead className="table-light">
            <tr>
              <th>EPIN</th>
              <th>ID DMS</th>
              <th>Nombre PDV</th>
              <th>Propietario</th>
              <th>Departamento</th>
              <th>Municipio</th>
              <th>Distribuidor</th>
              <th>Categoría</th>
            </tr>
          </thead>
  
          <tbody>
            {items.map((item) => (
              <tr key={item.eventId}>
                <td className="fw-semibold">
                  {item.epin || '-'}
                </td>
  
                <td>
                  {item.idDms || '-'}
                </td>
  
                <td>
                  {item.nombrePdv || '-'}
                </td>
  
                <td>
                  {item.propietario || '-'}
                </td>
  
                <td>
                  {item.departamento || '-'}
                </td>
  
                <td>
                  {item.municipio || '-'}
                </td>
  
                <td>
                  {item.distribuidor || '-'}
                </td>
  
                <td>
                  {item.categoria || '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  
  export default EpinEventTable