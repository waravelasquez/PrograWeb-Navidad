export default function Navidad({ titulo, descripcion, etiqueta }) {
  return (
    <div className="card h-100 shadow-sm border-danger">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-success">{etiqueta}</span>
        </div>
        <h5 className="card-title text-danger">{titulo}</h5>
        <p className="card-text text-muted">{descripcion}</p>
      </div>
    </div>
  );
}