import { useState } from 'react';

export default function EstadosPage() {
  const cancionesHoy = [
    ' "Mi Burrito Sabanero" pero en versión rock pesado a las 7 a.m.',
    ' "All I Want for Christmas Is You" gritada en la ducha sin ritmo.',
    ' "Campana sobre campana" tocada con cucharas y ollas de la cocina.',
    ' "Jingle Bells" en saxofón triste porque se acabó el panetón.',
    ' "Feliz Navidad" bailada como robot con calcetines en piso liso.',
  ];

  const ubicacionesSanta = [
    'Orbitando la Luna revisando si alguien ya abrió sus regalos escondidos.',
    'Comiendo salteñas de emergencia en una esquina porque los renos pidieron descanso.',
    'Atrapado en el tráfico del Polo Sur porque un reno olvidó SU Visa.',
    'Tomando café triple cargadísimo en una cabaña para aguantar la nochebuena.',
    'Escondido detrás del árbol fingiendo que no escuchó quién pidió un millón de dólares (yo).',
  ];

  const calcularDiasNavidad = () => {
    const hoy = new Date();
    const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    let navidad = new Date(hoy.getFullYear(), 11, 25);

    if (inicioHoy > navidad) {
      navidad = new Date(hoy.getFullYear() + 1, 11, 25);
    }

    const unDia = 1000 * 60 * 60 * 24;
    return Math.round((navidad - inicioHoy) / unDia);
  };

  const [diasReales] = useState(calcularDiasNavidad);
  const [diasUsuario, setDiasUsuario] = useState('');
  const [respuestaDias, setRespuestaDias] = useState(
    'Escribe un número de días y comprueba qué tan despierto estás.'
  );
  const [indiceCancion, setIndiceCancion] = useState(0);
  const [indiceSanta, setIndiceSanta] = useState(0);

  const evaluarAdivinanza = (e) => {
    e.preventDefault();
    const valor = Number(diasUsuario);

    if (diasUsuario.trim() === '' || Number.isNaN(valor) || valor < 0) {
      setRespuestaDias('Pon un número válido de días (0 o mayor), no vale escribir tonterías.');
      return;
    }

    const diferencia = Math.abs(valor - diasReales);

    if (diferencia === 0) {
      setRespuestaDias(
        `¡Exacto! Faltan ${diasReales} días: estás muy atento a Navidad.`
      );
    } else if (diferencia <= 5) {
      setRespuestaDias(
        `¡Casi le atinas! (Faltan ${diasReales} días): calma, ya recibirás tu regalo.`
      );
    } else if (valor > diasReales + 5) {
      setRespuestaDias(
        `Creo que te dormiste porque ya será Navidad, ¡despierta! (En realidad faltan ${diasReales} días).`
      );
    } else {
      setRespuestaDias(
        `¡Te adelantaste un montón! Aún faltan ${diasReales} días, no quieras abrir regalos antes de tiempo.`
      );
    }
  };

  return (
    <div>
      <h2 className="text-danger mb-3">Modo Navideño</h2>
      <p className="text-muted small mb-3">
        ¿Que modo estas hoy?
      </p>

      {/* Estado 1: Juego interactivo de días para Navidad */}
      <div className="p-3 border rounded mb-3 bg-light">
        <h5> ¿Cuántos días crees que faltan para Navidad?</h5>
        <form onSubmit={evaluarAdivinanza} className="d-flex flex-wrap gap-2 my-2">
          <input
            type="number"
            min="0"
            className="form-control form-control-sm input-dias-navidad"
            placeholder="00"
            value={diasUsuario}
            onChange={(e) => setDiasUsuario(e.target.value)}
          />
          <button type="submit" className="btn btn-sm btn-warning">
            Comprobar
          </button>
        </form>
        <p className="fw-bold mb-0">{respuestaDias}</p>
      </div>

      {/* Estado 2: Qué canción eres hoy */}
      <div className="p-3 border rounded mb-3 bg-light">
        <h5>¿Qué canción navideña eres hoy?</h5>
        <p className="fw-bold my-2">{cancionesHoy[indiceCancion]}</p>
        <button
          type="button"
          className="btn btn-sm btn-success"
          onClick={() => setIndiceCancion((indiceCancion + 1) % cancionesHoy.length)}
        >
          Cambiar mi canción de hoy
        </button>
      </div>

      {/* Estado 3: Dónde anda Santa */}
      <div className="p-3 border rounded bg-light">
        <h5>Rastreando a Santa Claus</h5>
        <p className="fw-bold my-2">{ubicacionesSanta[indiceSanta]}</p>
        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => setIndiceSanta((indiceSanta + 1) % ubicacionesSanta.length)}
        >
          Espiar a Santa Claus
        </button>
      </div>
    </div>
  );
}