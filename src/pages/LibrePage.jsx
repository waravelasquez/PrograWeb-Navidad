import { useState } from "react";

const emojis = ["🎄", "🎅", "🎁", "⛄", "🔔", "⭐", "🦌", "🍪"];

function crearCartas() {
  return [...emojis, ...emojis]
    .map((emoji) => ({
      id: Math.random(),
      emoji,
      volteada: false,
      encontrada: false,
    }))
    .sort(() => Math.random() - 0.5);
}

export default function LibrePage() {
  const [cartas, setCartas] = useState(crearCartas);
  const [seleccion, setSeleccion] = useState([]);
  const [movimientos, setMovimientos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);

  const ganado = cartas.every((c) => c.encontrada);
  const parejas = cartas.filter((c) => c.encontrada).length / 2;

  const voltear = (carta) => {
    if (bloqueado || carta.volteada || carta.encontrada) return;

    const nuevas = cartas.map((c) =>
      c.id === carta.id ? { ...c, volteada: true } : c
    );
    const nuevaSeleccion = [...seleccion, carta.id];

    setCartas(nuevas);
    setSeleccion(nuevaSeleccion);

    if (nuevaSeleccion.length === 2) {
      setMovimientos((m) => m + 1);
      setBloqueado(true);

      const [a, b] = nuevaSeleccion.map((id) => nuevas.find((c) => c.id === id));

      if (a.emoji === b.emoji) {
        // Pareja correcta
        setCartas((prev) =>
          prev.map((c) =>
            nuevaSeleccion.includes(c.id) ? { ...c, encontrada: true } : c
          )
        );
        setSeleccion([]);
        setBloqueado(false);
      } else {
        // No coinciden: se voltean de nuevo
        setTimeout(() => {
          setCartas((prev) =>
            prev.map((c) =>
              nuevaSeleccion.includes(c.id) ? { ...c, volteada: false } : c
            )
          );
          setSeleccion([]);
          setBloqueado(false);
        }, 900);
      }
    }
  };

  const reiniciar = () => {
    setCartas(crearCartas());
    setSeleccion([]);
    setMovimientos(0);
    setBloqueado(false);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Memorama navideño 🎮</h2>
      <p>Encuentra las 8 parejas de figuras navideñas.</p>

      <p>
        Movimientos: <strong>{movimientos}</strong> | Parejas:{" "}
        <strong>{parejas}/8</strong>
      </p>

      <div className="tablero-memo">
        {cartas.map((c) => (
          <button
            key={c.id}
            className={`carta-memo ${
              c.volteada || c.encontrada ? "abierta" : ""
            } ${c.encontrada ? "encontrada" : ""}`}
            onClick={() => voltear(c)}
          >
            {c.volteada || c.encontrada ? c.emoji : "🎁"}
          </button>
        ))}
      </div>

      {ganado && (
        <div className="mensaje-ganaste">
          🎉 ¡Ganaste en {movimientos} movimientos! ¡Feliz Navidad! 🎅
        </div>
      )}

      <button className="btn-reiniciar" onClick={reiniciar}>
        🔄 Reiniciar juego
      </button>
    </div>
  );
}